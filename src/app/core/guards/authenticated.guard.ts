import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthFacade } from "../facades";
import { catchError, tap } from "rxjs";

export const IsAuthenticated: CanActivateFn = () => {
  const authFacade = inject(AuthFacade);

  const isLoggedIn = authFacade.isLoggedIn();
  if (isLoggedIn) {
    return isLoggedIn;
  }

  return authFacade.isAuthenticated().pipe(
    tap((isLoggedIn) => {
      if (!isLoggedIn) {
        authFacade.markAsExpired();
      }
    })
  );
}