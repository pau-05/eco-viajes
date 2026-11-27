import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
// toSignal convierte un Observable en un signal, para leerlo en la plantilla sin async pipe
import { toSignal } from '@angular/core/rxjs-interop';
import { ViajesServices } from '../../../../core/services/viajes';
import { Reservas } from '../../../../core/services/reservas';
import { Viaje } from '../../../../core/models/viaje';

// Validador propio: una función que recibe el control y devuelve null (válido) o un objeto de error
function fechaFutura(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null; // si está vacío, de eso ya se encarga "required"
  const elegida = new Date(control.value);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return elegida < hoy ? { fechaPasada: true } : null;
}

@Component({
  selector: 'app-reservas-page',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './reservas-page.html',
})
export class ReservasPage {
  private fb = inject(FormBuilder);
  private viajesService = inject(ViajesServices);
  private reservasService = inject(Reservas);

  // Lista de viajes para el desplegable (initialValue: array vacío mientras carga)
  viajes = toSignal(this.viajesService.getViajes(), { initialValue: [] as Viaje[] });
  // Reservas ya hechas (signal de solo lectura del servicio)
  reservas = this.reservasService.reservas;

  confirmacion = signal('');

  form = this.fb.nonNullable.group({
    // Un <select> devuelve texto, así que el valor inicial '' significa "nada elegido"
    viajeId: ['', [Validators.required]],
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    fecha: ['', [Validators.required, fechaFutura]],
    personas: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
  });

  get f() {
    return this.form.controls;
  }

  reservar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue();
    // El id del select viene como texto: lo pasamos a número para buscar el viaje
    const viaje = this.viajes().find(v => v.id === Number(datos.viajeId));
    if (!viaje) return;

    this.reservasService.agregar({
      viajeId: viaje.id,
      viajeNombre: viaje.nombre,
      nombre: datos.nombre,
      email: datos.email,
      fecha: datos.fecha,
      personas: datos.personas,
      total: viaje.precio * datos.personas,
    });

    this.confirmacion.set(`Reserva confirmada: ${viaje.nombre}`);
    this.form.reset(); // vuelve a los valores iniciales (personas = 1)
  }

  cancelar(id: number) {
    this.reservasService.cancelar(id);
  }
}