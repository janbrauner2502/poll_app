import {Routes} from '@angular/router';
import {Homepage} from './pages/homepage/homepage';
import {SurveyDetail} from './pages/survey-detail/survey-detail';

export const routes: Routes = [
  {
    path: "", component: Homepage
  },
  {
    path: "survey/:id", component: SurveyDetail
  },
];
