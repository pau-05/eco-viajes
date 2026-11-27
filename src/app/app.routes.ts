import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'viajes' },
  {
    path: 'viajes',
    loadChildren: () => import('./features/viajes/viajes.route').then(m => m.VIAJES_ROUTES),
  },
];