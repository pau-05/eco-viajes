import { Component, inject, signal } from '@angular/core';
// FormBuilder: ayudante para crear formularios con menos código
// ReactiveFormsModule: habilita [formGroup], formControlName, etc. en la plantilla
// Validators: validaciones que vienen con Angular
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto-page',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto-page.html',
})
export class ContactoPage {
  private fb = inject(FormBuilder);

  // signal: valor reactivo (como un useState). Se lee con enviado() y se cambia con .set()
  enviado = signal(false);

  // El formulario es un grupo de controles. Cada control = [valor inicial, validaciones]
  // nonNullable: al hacer reset() vuelve a '' en vez de null
  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    asunto: ['', [Validators.required]],
    mensaje: ['', [Validators.required, Validators.minLength(10)]],
  });

  // Atajo para escribir f.nombre en la plantilla en vez de form.controls.nombre
  get f() {
    return this.form.controls;
  }

  enviar() {
    // Si hay errores, marcamos todos los campos como "tocados" para que se muestren los mensajes
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Simulación: en un proyecto real aquí llamarías a un servicio que envíe los datos al servidor
    console.log('Mensaje enviado:', this.form.getRawValue());
    this.enviado.set(true);
    this.form.reset();
  }
}