import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Question, Survey } from '../../models/survey.model';
import { SurveyService } from '../../services/survey';
import { ToastService } from '../../services/toast';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-survey-vote',
  styleUrl: './survey-vote.scss',
  templateUrl: './survey-vote.html',
})
export class SurveyVote {
  private surveyService = inject(SurveyService);
  private toastService = inject(ToastService);

  survey = input.required<Survey>();
  voted = output<void>();

  letters = 'ABCDEF';
  selectedAnswers = linkedSignal<number, Record<number, number[]>>({
    source: () => this.survey().id,
    computation: () => ({}),
  });
  hasVoted = linkedSignal({
    source: () => this.survey().id,
    computation: () => false,
  });

  isClosed = computed(() => !this.surveyService.isActive(this.survey()));
  isLocked = computed(() => this.hasVoted() || this.isClosed());

  canSubmit = computed(() =>
    !this.isLocked() &&
    (this.survey().questions ?? []).every((question) => this.getSelected(question.id).length > 0)
  );

  /**
  * Returns the ids of all selected answers of a question.
  * @param {number} questionId - The id of the question.
  * @returns {number[]} The selected answer ids.
  */
  getSelected(questionId: number): number[] {
    return this.selectedAnswers()[questionId] ?? [];
  }

  /**
  * Checks if an answer is currently selected.
  * @param {number} questionId - The id of the question.
  * @param {number} answerId - The id of the answer.
  * @returns {boolean} True if the answer is selected.
  */
  isSelected(questionId: number, answerId: number): boolean {
    return this.getSelected(questionId).includes(answerId);
  }

  /**
  * Selects or deselects an answer, depending on whether multiple answers are allowed.
  * @param {Question} question - The question the answer belongs to.
  * @param {number} answerId - The id of the clicked answer.
  */
  toggleAnswer(question: Question, answerId: number): void {
    const current = this.getSelected(question.id);
    const isChosen = current.includes(answerId);
    let updated: number[];
    if (question.allowMultiple) {
      updated = isChosen ? current.filter((id) => id !== answerId) : [...current, answerId];
    } else {
      updated = isChosen ? [] : [answerId];
    }
    this.selectedAnswers.update((selected) => ({ ...selected, [question.id]: updated }));
  }

  /**
  * Saves the selected answers as votes and informs the parent page.
  */
  async submitVote(): Promise<void> {
    const answerIds = Object.values(this.selectedAnswers()).flat();
    const success = await this.surveyService.vote(answerIds);
    if (success) {
      this.hasVoted.set(true);
      this.toastService.show('Thank you for your vote!');
      this.voted.emit();
    }
  }
}