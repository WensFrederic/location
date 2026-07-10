import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PlacesService {

  private overpassUrl =
    'https://overpass-api.de/api/interpreter';
   
   lugares: any[] = [];
   latitud: number = 0;
   longitud: number = 0;

  constructor(private http: HttpClient) {}
  
   

 buscarLugares(
  lat: number,
  lon: number,
  categoria: string = ''
): Observable<any> {

  let filtro = '';

  switch (categoria.toLowerCase()) {

    case 'restaurante':
    case 'restaurant':
      filtro = '"amenity"="restaurant"';
      break;

    case 'hotel':
      filtro = '"tourism"="hotel"';
      break;

    case 'hospital':
      filtro = '"amenity"="hospital"';
      break;

    case 'farmacia':
      filtro = '"amenity"="pharmacy"';
      break;

    case 'cafe':
    case 'cafeteria':
      filtro = '"amenity"="cafe"';
      break;

    case 'banco':
      filtro = '"amenity"="bank"';
      break;

    case 'gasolinera':
      filtro = '"amenity"="fuel"';
      break;

    case 'supermercado':
      filtro = '"shop"="supermarket"';
      break;

    default:
      filtro = '"amenity"';
      break;

  }

  const consulta = `
  [out:json];

  (
      node(around:1500,${lat},${lon})[${filtro}];
  );

  out body;
  `;

  return this.http.get(
    this.overpassUrl + '?data=' + encodeURIComponent(consulta)
  ); 



}

buscarPorCategoria(
  latitud: number,
  longitud: number,
  categoria: string
): Observable<any> {

  const consulta = `
    [out:json];

    (
      node["amenity"="${categoria}"](around:2000,${latitud},${longitud});
      way["amenity"="${categoria}"](around:2000,${latitud},${longitud});
      relation["amenity"="${categoria}"](around:2000,${latitud},${longitud});

      node["tourism"="${categoria}"](around:2000,${latitud},${longitud});
      way["tourism"="${categoria}"](around:2000,${latitud},${longitud});

      node["shop"="${categoria}"](around:2000,${latitud},${longitud});
      way["shop"="${categoria}"](around:2000,${latitud},${longitud});
    );

    out center;
  `;

  return this.http.get(
    this.overpassUrl +
    '?data=' +
    encodeURIComponent(consulta)
  );

}












} 




 


























































