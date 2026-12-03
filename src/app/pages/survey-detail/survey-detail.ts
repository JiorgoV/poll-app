import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SurveyService } from '../../services/survey';
import { Survey } from '../../models/survey.model';

@Component({
  selector: 'app-survey-detail',
  imports: [],
  templateUrl: './survey-detail.html',
  styleUrl: './survey-detail.scss',
})
export class SurveyDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private surveyService = inject(SurveyService);
  survey = signal<Survey | null>(null);

  /**
   * Reads the survey id from the URL and loads the survey.
   */
  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.survey.set(await this.surveyService.loadSurveyById(id));
  }
}
