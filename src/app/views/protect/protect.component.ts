import { Component, inject, OnInit } from "@angular/core";
import { RouterOutlet, Routes } from "@angular/router";
import { FooterComponent, HeaderComponent, SidebarComponent } from "./layouts";

import { route as dashboardRoute } from './dashboard/dashboard.routing';
import { route as workflowRoute } from './workflow/workflow.routing';
import { route as taskSchedulerRoute } from './task-scheduler/task-scheduler.routing';
import { route as managementRoute } from './management/management.routing';
import { route as jobsRoute } from './jobs/jobs.routing';
import { route as clientsRoute } from './clients/clients.routing';
import { ProtectedService } from "./protected.service";

export const routes: Routes = [
  dashboardRoute,
  workflowRoute,
  taskSchedulerRoute,
  managementRoute,
  jobsRoute,
  clientsRoute
];

@Component({
  selector: 'onw-views',
  template: `
    <main class="main-container">
      <onw-sidebar></onw-sidebar>
      <div class="page-wrapper">
        <onw-header></onw-header>
        <section class="page-content">
          <router-outlet />
        </section>
        <onw-footer></onw-footer>
      </div>
    </main>
  `,
  styles: `
    :host {
      --sb-width: 170px;
      --ph-height: 50px;
      --pf-height: 50px;

      display: block;

      .main-container {
        position: absolute;
        inset: 0;
        display: flex;
      }

      .page-wrapper {
        position: relative;
        display: block;
        flex: 1 1 auto;
        height: 100%;
        overflow: hidden;
      }
    }

    .page-content {
      height: 100%;
      overflow: auto;
      padding: 0.75rem 1.5rem;
      background-color: #f8f8f8;

      @at-root .has-header & {
        height: calc(100% - var(--ph-height));
      }

      @at-root .has-footer & {
        height: calc(100% - var(--pf-height));
      }

      @at-root .has-header.has-footer & {
        height: calc(100% - var(--ph-height) - var(--pf-height));
      }
    }
  `,
  imports: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    RouterOutlet
  ],
  providers: [ProtectedService]
})
export class ProtectComponent implements OnInit {
  private readonly _protectedService = inject(ProtectedService);

  ngOnInit(): void {
    this._protectedService.loadProcesses();
  }
}