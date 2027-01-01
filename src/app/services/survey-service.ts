import {inject, Service, signal} from '@angular/core';
import {Supabase} from './supabase';
import {Survey} from '../interfaces/survey';

@Service()
export class SurveyService {
  supabaseService = inject(Supabase)
  surveyList = signal<Survey[]>([]);
  endingSoonList = signal<Survey[]>([]);

  survey = signal<Survey>({
    id: 0,
    created_at: "",
    category: "",
    title: "",
    end_date: ""
  })

  async loadSurveys() {
    let {data: surveys, error} = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .order('id', {ascending: true})
    if (error) return console.error(error);
    this.surveyList.set(surveys ?? []);
    console.log(this.surveyList().at(0)?.end_date)
    this.remainingDays(this.surveyList().at(0)?.end_date ?? "")
  }

  async endingSoonSurveys() {
    let {data: surveys, error} = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .gte('end_date', new Date().toISOString().slice(0, 10))
      .order('end_date', {ascending: true})
      .limit(3)
    if (error) return console.error(error);
    this.endingSoonList.set(surveys ?? []);
  }

  remainingDays(endDate: string) {
    const today = new Date();
    const end = new Date(endDate);
    const diffDate = end.getTime() - today.getTime();
    return Math.ceil(diffDate / (1000 * 60 * 60 * 24));
  }
}
