import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'hotel',
    loadComponent: () => import('./hotel/hotel/hotel.page').then( m => m.HotelPage)
  },
  {
    path: 'busqueda',
    loadComponent: () => import('./buscar/busqueda/busqueda.page').then( m => m.BusquedaPage)
  },
];
