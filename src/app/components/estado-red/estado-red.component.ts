import { Component, inject } from '@angular/core';
import { RedService } from '../../services/red.service';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-estado-red',
  standalone: true,
  imports: [IonIcon],
  templateUrl: 'estado-red.component.html',
  styleUrls: ['estado-red.component.scss'],
})
export class EstadoRedComponent {
  readonly online = inject(RedService).online;

  constructor() {
    addIcons({ alertCircleOutline });
  }
}
