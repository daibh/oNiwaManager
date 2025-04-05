import { Route } from '@angular/router';

export const route: Route = {
  path: 'management',
  loadComponent: () => import('./management.component').then(_ => _.ManagementComponent),
  children: [
    {
      path: 'edit-browser-profile',
      pathMatch: 'full',
      loadComponent: () => import('./browser/edit-browser-profile/edit-browser-profile.component').then(_ => _.EditBrowserProfileComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Edit Browser Profile'
        }
      }
    },
    {
      path: 'edit-extension',
      pathMatch: 'full',
      loadComponent: () => import('./extension/edit/edit.component').then(_ => _.EditComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Edit Extension'
        }
      }
    }
  ]
};