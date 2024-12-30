import { Component, inject } from "@angular/core";
import { RouterLinkWithHref } from "@angular/router";
import { SignalrService } from "@core/services";
import { UserService } from "src/app/views/protect/management/user/user.service";

@Component({
  selector: 'onw-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  standalone: true,
  imports: [
    RouterLinkWithHref
  ]
})
export class DashboardComponent {
  private readonly _signalService = inject(SignalrService);
  private readonly _userService = inject(UserService);
  
  onCreateUser($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();
    this._userService.createUser({
      name: `User ${new Date().getUTCMilliseconds()}`,
      username: `User ${new Date().getUTCMilliseconds()}`,
      password: `User ${new Date().getUTCMilliseconds()}`
    });
  }

  onPostToGroup($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();
    this._signalService.dispatch('postToGroup', "Hello from Angular");
  }

  onAutomation($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();
    this._signalService.dispatch('automation');
  }
}