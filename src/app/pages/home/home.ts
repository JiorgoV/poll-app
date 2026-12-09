import { Component, inject, OnInit } from '@angular/core';
import { SurveyService } from '../../services/survey';
import { Hero } from '../../components/hero/hero';
import { EndingSoon } from '../../components/ending-soon/ending-soon';
import { SurveyList } from '../../components/survey-list/survey-list';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-home',
  imports: [Hero, EndingSoon, SurveyList, Header],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  surveyService = inject(SurveyService);

  /**
   * Loads all surveys when the component is initialized.
   */
  ngOnInit(): void {
    this.surveyService.loadSurveys();
  }
}
