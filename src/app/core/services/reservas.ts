import { Injectable, signal } from '@angular/core';
import { Reserva } from '../models/reserva';

@Injectable({ providedIn: 'root' }) // una única instancia para toda la app
export class Reservas {
  // Clave con la que guardamos los datos en el localStorage del navegador
  private readonly CLAVE = 'ecoviajes.reservas';

  // Estado privado (se puede modificar) y versión de solo lectura que exponemos al exterior.
  // Así solo este servicio puede cambiar la lista
  private _reservas = signal<Reserva[]>(this.cargar());
  reservas = this._reservas.asReadonly();

  // Omit<Reserva, 'id'>: el tipo Reserva sin el campo id (el id lo genera el servicio)
  agregar(datos: Omit<Reserva, 'id'>) {
    const nueva: Reserva = { ...datos, id: Date.now() };
    // update recibe la lista actual y devuelve la nueva (sin mutar la anterior, como en React)
    this._reservas.update(lista => [...lista, nueva]);
    this.guardar();
  }

  cancelar(id: number) {
    this._reservas.update(lista => lista.filter(r => r.id !== id));
    this.guardar();
  }

  // Lee las reservas guardadas al arrancar. Si no hay nada o está corrupto, empieza vacío
  private cargar(): Reserva[] {
    try {
      return JSON.parse(localStorage.getItem(this.CLAVE) ?? '[]');
    } catch {
      return [];
    }
  }

  // Así las reservas sobreviven a recargar la página
  private guardar() {
    localStorage.setItem(this.CLAVE, JSON.stringify(this._reservas()));
  }
}