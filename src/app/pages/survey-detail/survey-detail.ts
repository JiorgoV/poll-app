import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SurveyService } from '../../services/survey';
import { Survey } from '../../models/survey.model';
import { SurveyVote } from '../../components/survey-vote/survey-vote';
import { SurveyResults } from '../../components/survey-results/survey-results';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-survey-detail',
  imports: [SurveyVote, SurveyResults, Header],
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
    await this.loadSurvey();
  }

  /**
  * Reads the survey id from the URL and loads the survey with all questions and answers.
  */
  async loadSurvey(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.survey.set(await this.surveyService.loadSurveyById(id));
  }


}
