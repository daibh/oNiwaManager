import { Component } from "@angular/core";
import { RouterOutlet, Routes } from "@angular/router";
import { FooterComponent, HeaderComponent, SidebarComponent } from "./layouts";

import { route as dashboardRoute } from './dashboard/dashboard.routing';
import { route as autoTourRoute } from './auto-tour/auto-tour.routing';
import { route as managementRoute } from './management/management.routing';

export const routes: Routes = [
  dashboardRoute,
  autoTourRoute,
  managementRoute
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
  standalone: true,
  imports: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    RouterOutlet
  ],
  providers: []
})
export class ProtectComponent {

}