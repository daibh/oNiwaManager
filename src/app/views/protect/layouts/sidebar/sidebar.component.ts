import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthFacade } from "@core/facades";

@Component({
  selector: 'onw-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ]
})
export class SidebarComponent {
  readonly authFacade = inject(AuthFacade);
}