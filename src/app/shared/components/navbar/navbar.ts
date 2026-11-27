import { Component } from '@angular/core';
// RouterLink sustituye al href: navega sin recargar la página.
// RouterLinkActive añade una clase CSS al enlace de la ruta actual.
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  // En standalone, todo lo que use la plantilla se declara aquí en "imports".
  // (Esto es lo que antes se hacía en un NgModule.)
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {}