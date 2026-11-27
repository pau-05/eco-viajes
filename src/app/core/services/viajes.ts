import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Viaje } from '../models/viaje';

@Injectable({ providedIn: 'root' })
export class ViajesServices {
  private http = inject(HttpClient);

  getViajes(): Observable<Viaje[]> {
    return this.http.get<Viaje[]>('assets/data/viajes.json');
  }
}