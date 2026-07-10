import { Component,AfterViewInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent,IonHeader, IonTitle, IonToolbar,IonIcon, IonInput,IonButton,IonFab,IonLabel,IonItem, IonFooter, IonList,IonFabButton, IonButtons } from '@ionic/angular/standalone';
import{ Geolocation } from '@capacitor/geolocation';
import * as L from 'leaflet';
import { PlacesService } from 'src/app/services/places';
 import { addIcons } from 'ionicons';
import {search, locateOutline, shareSocialOutline, refreshOutline, layersOutline,restaurant,cafe,medical,bed, location, chevronForwardOutline,home,
bookmarkOutline,personOutline, searchOutline, menuOutline, ellipsisVertical, homeOutline, notificationsOutline, optionsOutline, navigateOutline, star } from 'ionicons/icons';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.page.html',
  styleUrls: ['./busqueda.page.scss'],
  standalone: true,
  imports: [IonContent,
    IonIcon, 
    IonLabel,
    IonInput,
    IonHeader,
    IonTitle,
    IonButton,
    IonFab,
    IonButtons,
    IonFabButton,
    IonFooter,
    IonItem,
    IonList,
    IonToolbar,
    CommonModule, FormsModule]
})

export class BusquedaPage implements AfterViewInit {

  constructor(
    private placesService: PlacesService
  ) {
      addIcons({menuOutline,
        notificationsOutline,
        searchOutline,
        optionsOutline,
        layersOutline,
        locateOutline,
        navigateOutline,
        star,
        homeOutline,
        bookmarkOutline,
        personOutline}); 

    }

    latitud: number = 0;
    longitud: number = 0;

    map!: L.Map;

    marcadorActual!: L.Marker;
    lugares: any[] = [];
    marcadores: L.Marker[] = [];

    textoBusqueda: string = '';

   

    async ngAfterViewInit(): Promise<void> {

    const exito = await this.obtenerUbicacion();

    if (exito) {

        this.crearMapa();

        this.mostrarMiUbicacion();

    }

}
   async obtenerUbicacion(): Promise<boolean> {

  return new Promise((resolve) => {

    if (!navigator.geolocation) {

      console.error('La geolocalización no está disponible en este navegador.');

      resolve(false);

      return;

    }

    navigator.geolocation.getCurrentPosition(

      (position) => {

        this.latitud = position.coords.latitude;
        this.longitud = position.coords.longitude;

        console.log('Latitud:', this.latitud);
        console.log('Longitud:', this.longitud);

        resolve(true);

      },

      (error) => {

        console.error('Error al obtener la ubicación:', error);

        resolve(false);

      },

      {

        enableHighAccuracy: true,
        timeout: 10000

      }

    );

  });


}

private crearMapa(): void {

  this.map = L.map('map').setView(

    [

      this.latitud,

      this.longitud

    ],

    16

  );

  L.tileLayer(

    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',

    {

      maxZoom: 19,

      attribution: '&copy; OpenStreetMap'

    }

  ).addTo(this.map);

}

private mostrarMiUbicacion(): void {

  if (this.marcadorActual) {

    this.map.removeLayer(this.marcadorActual);

  }

  this.marcadorActual = L.marker(

    [

      this.latitud,

      this.longitud

    ]

  )

  .addTo(this.map)

  .bindPopup('Mi ubicación')

  .openPopup();

}

buscarLugares(): void {

  this.placesService.buscarLugares(

    this.latitud,

    this.longitud

  )

  .subscribe({

    next: (respuesta: any) => {

      this.lugares = respuesta.elements;

      console.log('Lugares encontrados:', this.lugares);

      this.agregarMarcadores();

    },

    error: (error) => {

      console.error(

        'Error al buscar lugares:',

        error

      );

    }

  });

}

private agregarMarcadores(): void {

  // Eliminar marcadores anteriores

  this.marcadores.forEach(marker => {

    this.map.removeLayer(marker);

  });

  this.marcadores = [];

  // Agregar los nuevos marcadores

  this.lugares.forEach((lugar: any) => {

    const marcador = L.marker([

      lugar.lat,

      lugar.lon

    ])

    .addTo(this.map)

    .bindPopup(

      `<strong>${lugar.tags?.name || 'Lugar sin nombre'}</strong>`

    );

    this.marcadores.push(marcador);

  });

}

centrarUbicacion(): void {

  if (!this.map) {

    return;

  }

  this.map.flyTo(

    [

      this.latitud,

      this.longitud

    ],

    17,

    {

      animate: true,

      duration: 1.5

    }

  );

}

async compartirUbicacion(): Promise<void> {

  try {

    if (!this.latitud || !this.longitud) {

      console.log('No hay una ubicación disponible para compartir.');

      return;

    }

    const enlace = `https://www.google.com/maps?q=${this.latitud},${this.longitud}`;

    await Share.share({

      title: 'Mi ubicación',

      text: 'Te comparto mi ubicación actual.',

      url: enlace,

      dialogTitle: 'Compartir ubicación'

    });

  }

  catch (error: any) {

    console.error('Error al compartir la ubicación:', error);

  }

}

irLugar(lugar: any): void {

  if (!this.map) {

    return;

  }

  const lat = Number(lugar.lat);

  const lon = Number(lugar.lon);

  this.map.flyTo(

    [lat, lon],

    18,

    {

      animate: true,

      duration: 1.5

    }

  );

  L.popup()

    .setLatLng([lat, lon])

    .setContent(

      `
      <strong>${lugar.tags?.name || 'Lugar sin nombre'}</strong>
      <br>
      ${lugar.tags?.amenity ||
        lugar.tags?.tourism ||
        lugar.tags?.shop ||
        'Punto de interés'}
      `
    )

    .openOn(this.map);

}

buscarCategoria(): void {

  // Verificar que el usuario escribió una categoría

  if (!this.textoBusqueda.trim()) {

    console.log('Ingrese una categoría.');

    return;

  }

  // Buscar en OpenStreetMap

  this.placesService.buscarPorCategoria(

    this.latitud,

    this.longitud,

    this.textoBusqueda.trim().toLowerCase()

  ).subscribe({

    next: (respuesta: any) => {

      this.lugares = respuesta.elements;

      console.log('Lugares encontrados:', this.lugares);

      this.agregarMarcadores();

    },

    error: (error: any) => {

      console.error('Error al buscar:', error);

    }

  });

}
















}

  