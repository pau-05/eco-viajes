import { Component } from '@angular/core';
// RouterLink para que el botón del hero navegue a /viajes sin recargar la página
import { RouterLink } from '@angular/router';

// Forma de cada pilar. Una interfaz local basta porque solo se usa en este componente
interface Pilar {
  titulo: string;
  descripcion: string;
  icono: string; // emoji, para no depender de librerías de iconos de momento
}

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  // Datos de las tarjetas. Si mañana quieres un cuarto pilar, solo es añadir un objeto aquí
  pilares: Pilar[] = [
    {
      titulo: 'Naturaleza',
      descripcion: 'Rutas y destinos que respetan los ecosistemas y los protegen para el futuro.',
      icono: '🌿',
    },
    {
      titulo: 'Cultura',
      descripcion: 'Experiencias auténticas con las comunidades locales y sus tradiciones.',
      icono: '🏘️',
    },
    {
      titulo: 'Sostenibilidad',
      descripcion: 'Viajes con bajo impacto: transporte responsable y alojamientos eco.',
      icono: '♻️',
    },
  ];
}