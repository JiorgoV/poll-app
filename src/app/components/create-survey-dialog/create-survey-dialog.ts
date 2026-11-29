import { Component, inject } from '@angular/core';
import { DialogService } from '../../services/dialog';

@Component({
  imports: [],
  selector: 'app-create-survey-dialog',
  styleUrl: './create-survey-dialog.scss',
  templateUrl: './create-survey-dialog.html',
})
export class CreateSurveyDialog {
  dialogService = inject(DialogService)
}
