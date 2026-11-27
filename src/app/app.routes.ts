import { Routes } from '@angular/router';

export const routes: Routes = [
  // Al entrar en la raíz (/), redirigimos a /home. pathMatch 'full' = solo si la URL está vacía del todo
  { path: '', pathMatch: 'full', redirectTo: 'home' },

  // Lazy loading: el código de cada feature solo se descarga cuando el usuario visita esa ruta.
  // import() carga el archivo de forma dinámica y "then" nos da el array de rutas exportado.
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.routes').then(m => m.HOME_ROUTES),
  },
  {
    path: 'viajes',
    loadChildren: () => import('./features/viajes/viajes.route').then(m => m.VIAJES_ROUTES),
  },
  {
    path: 'reservas',
    loadChildren: () => import('./features/reservas/reservas.routes').then(m => m.RESERVAS_ROUTES),
  },
  {
    path: 'contacto',
    loadChildren: () => import('./features/contacto/contacto.routes').then(m => m.CONTACTO_ROUTES),
  },

  // Comodín: cualquier URL que no exista vuelve a home
  { path: '**', redirectTo: 'home' },
];