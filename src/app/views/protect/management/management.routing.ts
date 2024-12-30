import { Route } from '@angular/router';

export const route: Route = {
  path: 'management',
  loadComponent: () => import('./management.component').then(_ => _.ManagementComponent),
  children: []
};