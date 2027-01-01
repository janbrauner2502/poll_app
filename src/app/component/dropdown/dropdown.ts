import {Component, signal} from '@angular/core';
import {SelectedCategory} from '../selected-category/selected-category';

@Component({
  imports: [
    SelectedCategory
  ],
  selector: 'app-dropdown',
  styleUrl: './dropdown.scss',
  templateUrl: './dropdown.html',
})
export class Dropdown {
  categoryArray: string[] = ["All Surveys", "Gaming", "Healthy Lifestyle", "Team Activities", "Health & Wellness", "Gaming & Entertainment", "Education & Learning", "Lifestyle & Preferences", "Technology & Innovation"]
  categoryName = signal("");

  selectedCategory(category: string) {
    if (category === "All Surveys") {
      this.categoryName.set("");
    } else this.categoryName.set(category);
  }
}
