import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importamos nuestros componentes compartidos para poder usarlos en app.html
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';

@Component({
  selector: 'app-root',
  // Cada componente que uses como etiqueta en la plantilla debe estar aquí
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
})
export class App {}