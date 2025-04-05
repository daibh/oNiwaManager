import { Route } from '@angular/router';

export const route: Route = {
  path: 'jobs',
  loadComponent: () => import('./jobs.component').then(_ => _.JobsComponent),
  data: {
    header: {
      icon: 'bi-activity',
      title: 'Jobs'
    }
  },
  children: []
};