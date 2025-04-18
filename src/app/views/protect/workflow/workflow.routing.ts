import { Route } from '@angular/router';

export const route: Route = {
  path: 'workflows',
  loadComponent: () => import('./workflow.component').then(_ => _.WorkflowComponent),
  data: {
    header: {
      icon: 'bi-activity',
      title: 'Tự động hóa'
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
      path: 'edit/:id',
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
      path: 'detail/:id',
      pathMatch: 'full',
      loadComponent: () => import('./detail/detail.component').then(_ => _.DetailComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Nhiệm vụ'
        }
      }
    }
  ]
};