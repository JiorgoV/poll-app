import { Component, input } from '@angular/core';
import { Survey } from '../../models/survey.model';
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
}
