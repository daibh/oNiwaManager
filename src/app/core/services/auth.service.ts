import { inject, Injectable } from "@angular/core";
import { catchError, map, Observable } from "rxjs";
import { environment } from "@environment/environment";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _http = inject(HttpClient);
  
  authenticate(credential: { email: string, password: string }): Observable<unknown> {
    return this._http.post<unknown>(`${environment.endpoint}/api/auth`, credential);
  }

  isAuthenticated(): Observable<boolean> {
    return this._http.get<boolean>(`${environment.endpoint}/api/auth`).pipe(
      map(() => true),
      catchError(() => [false])
    );
  }
}