import { Injectable, computed, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, delay, finalize, Observable, of, tap } from "rxjs";
import { AuthService, SignalrService } from "../services";

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly _authService = inject(AuthService);
  private readonly _signalService = inject(SignalrService);
  private readonly _router = inject(Router);
  private readonly _isLoggedIn = signal<boolean>(false);
  private readonly _isValidating = signal<boolean>(false);
  private readonly _error = signal<string | undefined>(undefined);

  readonly isLoggedIn = computed(() => this._isLoggedIn());
  readonly isValidating = computed(() => this._isValidating());
  readonly error = computed(() => this._error());

  authenticate(credential: { email: string, password: string }): void {
    this._isValidating.set(true);
    this._error.set(undefined);
    this._authService.authenticate(credential)
      .pipe(
        delay(1000), // delay 1s to let the animation completely present before navigate
        tap(() => this._signalService.reconnect()),
        tap(() => this._isLoggedIn.set(true)),
        tap(() => this._router.navigate(['/'])),
        catchError((reason) => of(reason)
          .pipe(
            delay(1000), // delay 1s to let the animation completely present before show error
            tap(({ error }) => {
              this._error.set(error.message);
            })
          ),
        ),
        finalize(() => this._isValidating.set(false))
      )
      .subscribe()
  }

  isAuthenticated(): Observable<boolean> {
    return this._authService.isAuthenticated()
      .pipe(tap(() => this._isLoggedIn.set(true)));
  }

  markAsExpired(): void {
    this._isLoggedIn.set(false);
    this._router.navigate(['/', 'login']);
  }
}