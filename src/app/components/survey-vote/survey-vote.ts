import { Component, computed, input, signal } from '@angular/core';
import { Question, Survey } from '../../models/survey.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-survey-vote',
  styleUrl: './survey-vote.scss',
  templateUrl: './survey-vote.html',
})
export class SurveyVote {
  survey = input.required<Survey>();
  letters = 'ABCDEF';
  selectedAnswers = signal<Record<number, number[]>>({});

  canSubmit = computed(() =>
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
}
