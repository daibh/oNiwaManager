import { Route } from '@angular/router';

export const route: Route = {
  path: 'auto-tour',
  loadComponent: () => import('./auto-tour.component').then(_ => _.AutoTourComponent),
  data: {
    header: {
      icon: 'bi-activity',
      title: 'Tự động hóa'
    }
  },
  children: [
    {
      path: 'edit',
      pathMatch: 'full',
      loadComponent: () => import('./edit/edit.component').then(_ => _.EditComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Nhiệm vụ'
        }
      }
    }
  ]
};