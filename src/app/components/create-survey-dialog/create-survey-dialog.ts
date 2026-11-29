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

  surveyForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    endDate: [''],
    category: ['', Validators.required],
  })
}
