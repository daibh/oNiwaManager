import { Route } from '@angular/router';

export const route: Route = {
  path: 'task-schedulers',
  loadComponent: () => import('./task-scheduler.component').then(_ => _.TaskSchedulerComponent),
  data: {
    header: {
      icon: 'bi-activity',
      title: 'Task Scheduler'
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
          title: 'Create'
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
          title: 'Edit'
        }
      }
    },
    {
      path: 'execute/:id',
      pathMatch: 'full',
      loadComponent: () => import('./execute/execute.component').then(_ => _.ExecuteComponent),
      data: {
        header: {
          icon: 'bi-plus',
          title: 'Execute'
        }
      }
    }
  ]
};