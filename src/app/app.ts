import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CreateSurveyDialog } from './components/create-survey-dialog/create-survey-dialog';
import { DialogService } from './services/dialog';
import { Toast } from './components/toast/toast';


@Component({
  imports: [RouterOutlet, CreateSurveyDialog, Toast],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  dialogService = inject(DialogService)
}
