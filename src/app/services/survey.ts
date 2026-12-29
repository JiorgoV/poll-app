import { Service, signal, computed } from '@angular/core';
import { createClient, RealtimeChannel } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { Survey, NewQuestion, NewSurvey, } from '../models/survey.model';


@Service()
export class SurveyService {

    supabase = createClient(environment.supabaseUrl, environment.supabaseKey);

    surveyList = signal<Survey[]>([]);

    endingSoonSurveys = computed(() =>
        this.surveyList()
            .filter((survey) => survey.endDate && this.isActive(survey))
            .sort((a, b) => new Date(a.endDate!).getTime() - new Date(b.endDate!).getTime())
            .slice(0, 3)
    )

    /**
    * Loads all surveys from Supabase and stores them in the surveyList signal.
    * @returns {Promise<void>}
    */
    async loadSurveys(): Promise<void> {
        const { data, error } = await this.supabase
            .from('surveys')
            .select('id, title, description, category, endDate:end_date');
        if (error) {
            console.error('Error loading surveys:', error.message);
            return;
        }
        this.surveyList.set(data ?? []);
    }

    /**
    * Checks if a survey is still running.
    * @param {Survey} survey - The survey to check.
    * @returns {boolean} True if the survey has no end date or ends in the future.
    */
    isActive(survey: Survey): boolean {
        if (!survey.endDate) {
            return true;
        }
        return new Date(survey.endDate) > new Date();
    }

    /**
    * Calculates the number of days until a survey ends.
    * @param {string} endDate - The end date of the survey.
    * @returns {number} The remaining days, rounded up.
    */
    getDaysLeft(endDate: string): number {
        const msPerDay = 1000 * 60 * 60 * 24;
        const diff = new Date(endDate).getTime() - new Date().getTime();
        return Math.ceil(diff / msPerDay);
    }

    /**
    * Saves a new survey with all its questions and answers and reloads the list.
    * @param {NewSurvey} newSurvey - The survey data from the form.
    * @returns {Promise<number | null>} The id of the new survey, or null if saving failed.
    */
    async createSurvey(newSurvey: NewSurvey): Promise<number | null> {
        const surveyId = await this.insertSurvey(newSurvey);
        if (!surveyId) {
            return null;
        }
        for (const question of newSurvey.questions) {
            await this.insertQuestion(surveyId, question);
        }
        await this.loadSurveys();
        return surveyId;
    }

    /**
    * Converts the form data into a row for the surveys table.
    * @param {NewSurvey} newSurvey - The survey data from the form.
    * @returns The row object with database column names.
    */
    private toSurveyRow(newSurvey: NewSurvey) {
        return {
            title: newSurvey.title,
            description: newSurvey.description || null,
            category: newSurvey.category,
            end_date: newSurvey.endDate ? `${newSurvey.endDate}T23:59:59` : null,
        };
    }

    /**
    * Inserts the survey itself into the surveys table.
    * @param {NewSurvey} newSurvey - The survey data from the form.
    * @returns {Promise<number | null>} The id of the new survey, or null on error.
    */
    private async insertSurvey(newSurvey: NewSurvey): Promise<number | null> {
        const { data, error } = await this.supabase
            .from('surveys')
            .insert(this.toSurveyRow(newSurvey))
            .select('id')
            .single();
        if (error) {
            console.error('Error saving survey:', error.message);
            return null;
        }
        return data.id;
    }

    /**
    * Inserts one question and all its answers.
    * @param {number} surveyId - The id of the survey the question belongs to.
    * @param {NewQuestion} question - The question data from the form.
    */
    private async insertQuestion(surveyId: number, question: NewQuestion): Promise<void> {
        const { data, error } = await this.supabase
            .from('questions')
            .insert({ survey_id: surveyId, text: question.text, allow_multiple: question.allowMultiple })
            .select('id')
            .single();
        if (error) {
            console.error('Error saving question:', error.message);
            return;
        }
        const answers = question.answers.map((text) => ({ question_id: data.id, text }));
        await this.supabase.from('answers').insert(answers);
    }

    /**
    * Loads one survey including its questions and answers.
    * @param {number} id - The id of the survey.
    * @returns {Promise<Survey | null>} The survey, or null if it was not found.
    */
    async loadSurveyById(id: number): Promise<Survey | null> {
        const { data, error } = await this.supabase
            .from('surveys')
            .select(`id, title, description, category, endDate:end_date,
      questions(id, text, allowMultiple:allow_multiple, answers(id, text, votes))`)
            .eq('id', id)
            .order('id', { referencedTable: 'questions' }).order('id', { referencedTable: 'questions.answers' })
            .single();
        if (error) {
            console.error('Error loading survey:', error.message);
            return null;
        }
        return data;
    }

    /**
    * Adds one vote to each of the given answers.
    * @param {number[]} answerIds - The ids of the selected answers.
    * @returns {Promise<boolean>} True if the votes were saved.
    */
    async vote(answerIds: number[]): Promise<boolean> {
        const { error } = await this.supabase.rpc('increment_votes', { answer_ids: answerIds });
        if (error) {
            console.error('Error saving vote:', error.message);
            return false;
        }
        return true;
    }

    /**
    * Listens for vote changes in the answers table.
    * @param {(answerId: number) => void} onChange - Called with the id of the changed answer.
    * @returns {RealtimeChannel} The channel, so it can be removed later.
    */
    subscribeToVotes(onChange: (answerId: number) => void): RealtimeChannel {
        return this.supabase
            .channel('answers-votes')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'answers' },
                (payload) => onChange(payload.new['id']))
            .subscribe();
    }

    /**
    * Stops listening to a realtime channel.
    * @param {RealtimeChannel} channel - The channel to remove.
    */
    removeChannel(channel: RealtimeChannel): void {
        this.supabase.removeChannel(channel);
    }

    constructor() {

    }

}



