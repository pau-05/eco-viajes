import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';

export const HOME_ROUTES: Routes = [
  // path vacío = la ruta base de la feature (/home)
  { path: '', component: HomePage },
];