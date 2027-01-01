import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Dropdown} from '../../components/dropdown/dropdown';
import {SurveyService} from '../../services/survey-service';

@Component({
  imports: [RouterLink, Dropdown],
  selector: 'app-homepage',
  styleUrl: './homepage.scss',
  templateUrl: './homepage.html',
})
export class Homepage {
  surveyService = inject(SurveyService);

  ngOnInit(): void {
   this.surveyService.loadSurveys();
   this.surveyService.endingSoonSurveys();
  }

  protected readonly SurveyService = SurveyService;
}
