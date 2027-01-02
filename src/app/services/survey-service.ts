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
    description: "",
    end_date: ""
  })

  async loadSurveys() {
    let {data: surveys, error} = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .order('id', {ascending: true})
    if (error) return console.error(error);
    this.surveyList.set(surveys ?? []);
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
    const today = new Date().setHours(0, 0, 0, 0);
    const end = new Date(endDate).setHours(0, 0, 0, 0);
    const diffDate = end - today;
    return Math.round(diffDate / (1000 * 60 * 60 * 24));
  }
}
