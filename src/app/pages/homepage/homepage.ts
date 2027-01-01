import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Dropdown} from '../../component/dropdown/dropdown';

@Component({
  imports: [RouterLink, Dropdown],
  selector: 'app-homepage',
  styleUrl: './homepage.scss',
  templateUrl: './homepage.html',
})
export class Homepage {
}
