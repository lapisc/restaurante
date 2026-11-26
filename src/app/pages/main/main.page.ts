import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [IonContent, RouterLink],
  templateUrl: 'main.page.html',
  styleUrls: ['main.page.scss'],
})
export class MainPage {}
