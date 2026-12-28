import { Component, inject, OnInit, signal, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SurveyService } from '../../services/survey';
import { Survey } from '../../models/survey.model';
import { SurveyVote } from '../../components/survey-vote/survey-vote';
import { SurveyResults } from '../../components/survey-results/survey-results';
import { Header } from '../../components/header/header';
import { RealtimeChannel } from '@supabase/supabase-js';

@Component({
  selector: 'app-survey-detail',
  imports: [SurveyVote, SurveyResults, Header],
  templateUrl: './survey-detail.html',
  styleUrl: './survey-detail.scss',
})

export class SurveyDetail implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private surveyService = inject(SurveyService);
  private votesChannel?: RealtimeChannel;

  survey = signal<Survey | null>(null);

  /**
  * Loads the survey and starts listening for new votes.
  */
  ngOnInit(): void {
    this.route.paramMap.subscribe(() => this.loadSurvey());
    this.votesChannel = this.surveyService.subscribeToVotes((answerId) => this.handleVoteChange(answerId));
  }

  /**
  * Stops listening for new votes when the page is left.
  */
  ngOnDestroy(): void {
    if (this.votesChannel) {
      this.surveyService.removeChannel(this.votesChannel);
    }
  }

  /**
  * Reads the survey id from the URL and loads the survey with all questions and answers.
  */
  async loadSurvey(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.survey.set(await this.surveyService.loadSurveyById(id));
  }

  /**
  * Reloads the survey if the changed answer belongs to it.
  * @param {number} answerId - The id of the answer that got a new vote.
  */
  private handleVoteChange(answerId: number): void {
    if (this.containsAnswer(answerId)) {
      this.loadSurvey();
    }
  }

  /**
  * Checks if an answer belongs to the currently shown survey.
  * @param {number} answerId - The id of the answer.
  * @returns {boolean} True if the answer is part of this survey.
  */
  private containsAnswer(answerId: number): boolean {
    return (this.survey()?.questions ?? []).some((question) =>
      question.answers.some((answer) => answer.id === answerId)
    );
  }
}
