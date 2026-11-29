import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { EstadoRedComponent } from '../../components/estado-red/estado-red.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [IonContent, RouterLink, EstadoRedComponent],
  templateUrl: 'main.page.html',
  styleUrls: ['main.page.scss'],
})
export class MainPage {}
