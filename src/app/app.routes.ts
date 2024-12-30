import { Routes } from '@angular/router';
import { IsAuthenticated } from '@core/guards';

export const routes: Routes = [
  {
    path: '',
    canActivate: [IsAuthenticated],
    loadComponent: () => import('./views/protect/protect.component').then(_ => _.ProtectComponent),
    loadChildren: () => import('./views/protect/protect.component').then(_ => _.routes)
  },
  {
    path: 'login',
    loadComponent: () => import('./views/login/login.component').then(_ => _.LoginComponent)
  }
];
