import { Route } from '@angular/router';

export const route: Route = {
  path: '',
  loadComponent: () => import('./dashboard.component').then(_ => _.DashboardComponent),
  data: {
    header: {
      icon: 'bi-speedometer2',
      title: 'Dashboard'
    }
  }
};