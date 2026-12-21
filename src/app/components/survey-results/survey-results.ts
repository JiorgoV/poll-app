import { Component, computed, input, signal } from '@angular/core';
import { Survey } from '../../models/survey.model';
import { Question } from '../../models/survey.model';
import { Answer } from '../../models/survey.model';

@Component({
  imports: [],
  selector: 'app-survey-results',
  styleUrl: './survey-results.scss',
  templateUrl: './survey-results.html',
})
export class SurveyResults {
  survey = input.required<Survey>();
  letters = 'ABCDEF';
  hasVotes = computed(() =>
    (this.survey().questions ?? []).some((question) =>
      question.answers.some((answer) => answer.votes > 0)
    )
  );

  /**
   * Calculates the share of votes for one answer of a question.
   * @param {Question} question - The question the answer belongs to.
   * @param {Answer} answer - The answer to calculate the share for.
   * @returns {number} The share of votes in percent, rounded.
   */
  getPercent(question: Question, answer: Answer): number {
    const total = question.answers.reduce((sum, item) => sum + item.votes, 0);
    return total === 0 ? 0 : Math.round((answer.votes / total) * 100);
  }

  isOpen = signal(false);

  /**
   * Shows or hides the results on mobile.
   */
  toggleResults(): void {
    this.isOpen.update((open: any) => !open);
  }
}
