import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { DialogService } from '../../services/dialog';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { CATEGORIES } from '../../models/survey.model';
import { SurveyService } from '../../services/survey';
import { ToastService } from '../../services/toast';
import { Router } from '@angular/router';



@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-create-survey-dialog',
  styleUrl: './create-survey-dialog.scss',
  templateUrl: './create-survey-dialog.html',
})
export class CreateSurveyDialog implements OnInit, OnDestroy {
  dialogService = inject(DialogService);
  surveyService = inject(SurveyService);
  toastService = inject(ToastService)
  private fb = inject(FormBuilder);
  private router = inject(Router);

  categories = CATEGORIES;

  letters = 'ABCDEF';

  isSaving = signal(false);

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
      answers: this.fb.array([this.createAnswer(), this.createAnswer()])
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

  /**
  * Removes a question. The first question is only cleared, never removed.
  * @param {number} questionIndex - The index of the question.
  */
  removeQuestion(questionIndex: number): void {
    const questions = this.surveyForm.controls.questions;
    if (questionIndex === 0) {
      questions.at(0).reset();
    } else {
      questions.removeAt(questionIndex);
    }
  }

  /**
  * Removes an answer. If only two answers are left, the answer is only cleared.
  * @param {number} questionIndex - The index of the question.
  * @param {number} answerIndex - The index of the answer.
  */
  removeAnswer(questionIndex: number, answerIndex: number): void {
    const answers = this.getAnswers(questionIndex);
    if (answers.length > 2) {
      answers.removeAt(answerIndex);
    } else {
      answers.at(answerIndex).reset();
    }
  }

  /**
  * Clears a single survey field.
  * @param {'title' | 'description' | 'endDate'} field - The name of the field to clear.
  */
  clearField(field: 'title' | 'description' | 'endDate'): void {
    this.surveyForm.controls[field].reset();
  }

  /**
  * Checks if an error message should be shown for a form field.
  * @param {AbstractControl} control - The form field to check.
  * @returns {boolean} True if the field is invalid and was already touched.
  */
  showError(control: AbstractControl): boolean {
    return control.invalid && control.touched;
  }

  /**
  * Validates the form and saves the survey if all required fields are filled.
  */
  async publish(): Promise<void> {
    if (this.surveyForm.invalid) {
      this.surveyForm.markAllAsTouched();
      return;
    }
    this.isSaving.set(true);
    const surveyId = await this.surveyService.createSurvey(this.surveyForm.getRawValue());
    this.isSaving.set(false);
    if (surveyId) {
      this.dialogService.closeCreate();
      this.toastService.show('Your survey is now published');
      this.router.navigate(['/survey', surveyId]);
    }
  }

  /**
  * Prevents the page behind the dialog from scrolling.
  */
  ngOnInit(): void {
    document.body.classList.add('no-scroll');
  }

  /**
  * Allows the page to scroll again when the dialog is closed.
  */
  ngOnDestroy(): void {
    document.body.classList.remove('no-scroll');
  }

}
