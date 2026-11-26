import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { star } from 'ionicons/icons';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [IonIcon],
  templateUrl: 'rating-stars.component.html',
  styleUrls: ['rating-stars.component.scss'],
})
export class RatingStarsComponent {
  @Input() rating = 0;

  readonly stars = [1, 2, 3, 4, 5];

  constructor() {
    addIcons({ star });
  }
}
