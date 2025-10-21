import { Route } from '@angular/router';

export const route: Route = {
  path: 'management',
  loadComponent: () => import('./management.component').then(_ => _.ManagementComponent),
  children: [
    {
      path: 'edit-profile',
      pathMatch: 'full',
      loadComponent: () => import('./browser/edit-browser-profile/edit-browser-profile.component').then(_ => _.EditBrowserProfileComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Create Profile'
        }
      }
    },
    {
      path: 'edit-profile/:id',
      pathMatch: 'full',
      loadComponent: () => import('./browser/edit-browser-profile/edit-browser-profile.component').then(_ => _.EditBrowserProfileComponent),
      data: {
        header: {
          icon: 'bi-pencil',
          title: 'Edit Profile'
        }
      }
    },
    {
      path: 'edit-proxy',
      pathMatch: 'full',
      loadComponent: () => import('./proxy/edit/edit.component').then(_ => _.EditComponent),
      data: {
        header: {
          icon: 'bi-pencil',
          title: 'Create Proxy'
        }
      }
    },
    {
      path: 'edit-proxy/:id',
      pathMatch: 'full',
      loadComponent: () => import('./proxy/edit/edit.component').then(_ => _.EditComponent),
      data: {
        header: {
          icon: 'bi-pencil',
          title: 'Edit Proxy'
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