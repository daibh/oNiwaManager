import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalrService } from './core/services';
import { UserService } from './views/protect/management/user/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [UserService]
})
export class AppComponent {
  private readonly _signalService = inject(SignalrService);
  title = 'angular-signalr-app';

  ngOnInit(): void {
    this._signalService.connect();
  }

  ngOnDestroy(): void {
    this._signalService.disconnect();
  }
}
