import { Component, inject, input } from '@angular/core';
import { SurveyService } from '../../services/survey';
import { Survey } from '../../models/survey.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-survey-card',
  styleUrl: './survey-card.scss',
  templateUrl: './survey-card.html',
})
export class SurveyCard {
  surveyService = inject(SurveyService);

  survey = input.required<Survey>();
}
