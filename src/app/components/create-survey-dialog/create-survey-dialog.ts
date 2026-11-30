import { Component, inject } from '@angular/core';
import { DialogService } from '../../services/dialog';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIES } from '../../models/survey.model';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-create-survey-dialog',
  styleUrl: './create-survey-dialog.scss',
  templateUrl: './create-survey-dialog.html',
})
export class CreateSurveyDialog {
  dialogService = inject(DialogService);
  private fb = inject(FormBuilder);

  categories = CATEGORIES;

  letters = 'ABCDEF'

  surveyForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    endDate: [''],
    category: ['', Validators.required],
    questions: this.fb.array([this.createQuestion()])
  });

  /**
  * Creates a new question group with two empty answers.
  * @returns The form group for one question.
  */

  createQuestion() {
    return this.fb.nonNullable.group({
      text: ['', Validators.required],
      allowMultiple: [false],
      answers: this.fb.array([this.createAnswer(), this.createAnswer()],)
    });
  }

  /**
  * Creates a new required answer field.
  * @returns The form control for one answer.
  */
  createAnswer() {
    return this.fb.nonNullable.control('', Validators.required);
  }

  /**
  * Returns the answers array of a question.
  * @param {number} questionIndex - The index of the question.
  * @returns The form array with all answers of this question.
  */
  getAnswers(questionIndex: number) {
    return this.surveyForm.controls.questions.at(questionIndex).controls.answers;
  }

  /**
  * Adds a new empty question to the form.
  */
  addQuestion(): void {
    this.surveyForm.controls.questions.push(this.createQuestion());
  }

  /**
  * Adds a new answer to a question, up to a maximum of six.
  * @param {number} questionIndex - The index of the question.
  */
  addAnswer(questionIndex: number): void {
    const answers = this.getAnswers(questionIndex);
    if (answers.length < 6) {
      answers.push(this.createAnswer());
    }

  }
}
