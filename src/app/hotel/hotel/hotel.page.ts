import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonIcon, IonButton, IonButtons,IonLabel, IonList, IonSearchbar, IonItem, IonFooter, IonFab, IonFabButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-hotel',
  templateUrl: './hotel.page.html',
  styleUrls: ['./hotel.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader,
    IonIcon, 
    IonToolbar, 
    IonButton,
    IonLabel, 
    IonSearchbar,
    IonItem,
    IonButton,
    IonList, 
    IonFooter,
    IonFab,
    IonFabButton,
    CommonModule, FormsModule]
})
export class HotelPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
