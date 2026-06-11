import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';

import { UserRegisterRequest } from '../models/user-register-request';
import { UserLoginRequest } from '../models/user-login-request';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = '/api/auth';

  loggedIn$ = new BehaviorSubject<boolean>(this.isLoggedIn());

  constructor(private http: HttpClient) { }

  register(request: UserRegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/register`,
      request
    ).pipe(
      tap(response => this.saveToken(response))
    );
  }

  login(request: UserLoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/login`,
      request
    ).pipe(
      tap(response => this.saveToken(response))
    );
  }

  private saveToken(response: AuthResponse): void {

    localStorage.setItem('token', response.token);
    localStorage.setItem('username', response.username);
    localStorage.setItem('fullName', response.fullName);

    if (response.roles) {
      localStorage.setItem(
        'roles',
        JSON.stringify(response.roles)
      );
    }

    this.loggedIn$.next(true);
  }

  logout(): void {

    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('fullName');
    localStorage.removeItem('roles');

    this.loggedIn$.next(false);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  getFullName(): string | null {
    return localStorage.getItem('fullName');
  }

  hasRole(role: string): boolean {

    const roles = localStorage.getItem('roles');

    if (!roles) {
      return false;
    }

    return JSON.parse(roles).includes(role);
  }

}
