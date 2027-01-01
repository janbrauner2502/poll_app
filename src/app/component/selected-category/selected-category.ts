import {Component, input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-selected-category',
  styleUrl: './selected-category.scss',
  template: `
    <div class="survey-category__selected">{{ categoryName() }}</div>`
})

export class SelectedCategory {
  categoryName = input("");
}
