import { Component, HostListener, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline, wifiOutline } from 'ionicons/icons';

@Component({
  selector: 'app-estado-red',
  standalone: true,
  imports: [IonIcon],
  templateUrl: 'estado-red.component.html',
  styleUrls: ['estado-red.component.scss'],
})
export class EstadoRedComponent {
  readonly online = signal(navigator.onLine);

  constructor() {
    addIcons({ wifiOutline, alertCircleOutline });
  }

  @HostListener('window:online')
  onOnline(): void {
    this.online.set(true);
  }

  @HostListener('window:offline')
  onOffline(): void {
    this.online.set(false);
  }
}
