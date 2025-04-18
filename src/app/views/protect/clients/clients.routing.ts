import { Route } from '@angular/router';

export const route: Route = {
  path: 'clients',
  loadComponent: () => import('./clients.component').then(_ => _.ClientsComponent),
  data: {
    header: {
      icon: 'bi-activity',
      title: 'Clients'
    }
  },
  children: [
    {
      path: 'create',
      pathMatch: 'full',
      loadComponent: () => import('./edit/edit.component').then(_ => _.EditComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Nhiệm vụ'
        }
      }
    },
    {
      path: 'terminal/:clientId',
      pathMatch: 'full',
      loadComponent: () => import('./terminal/terminal.component').then(_ => _.TerminalComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Nhiệm vụ'
        }
      }
    }
  ]
};