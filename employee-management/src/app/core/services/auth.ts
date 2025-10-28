import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, SignupRequest, SignupResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  // Login
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials)
      .pipe(
        tap(response => {
          this.setToken(response.token);
          this.setUserData(response);
          this.isAuthenticatedSubject.next(true);
        })
      );
  }

  // Signup
  signup(data: SignupRequest): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(`${this.apiUrl}/auth/signup`, data);
  }

  // Logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    this.isAuthenticatedSubject.next(false);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.hasToken();
  }

  // Get JWT Token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Set JWT Token
  private setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // Set User Data
  private setUserData(response: LoginResponse): void {
    localStorage.setItem('userRole', response.role);
    localStorage.setItem('userName', response.fullName);
    localStorage.setItem('userEmail', response.email);
    localStorage.setItem('userId', response.userId.toString());
  }

  // Get User Role
  getUserRole(): string {
    return localStorage.getItem('userRole') || '';
  }

  // Get User Name
  getUserName(): string {
    return localStorage.getItem('userName') || '';
  }

  // Get User Email
  getUserEmail(): string {
    return localStorage.getItem('userEmail') || '';
  }

  // Get User ID
  getUserId(): number {
    const id = localStorage.getItem('userId');
    return id ? parseInt(id) : 0;
  }

  // Check if user is Admin
  isAdmin(): boolean {
    return this.getUserRole() === 'Admin';
  }

  // Check if user is SubAdmin
  isSubAdmin(): boolean {
    return this.getUserRole() === 'SubAdmin';
  }

  // Private helper: Check if token exists
  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  // Decode JWT token (optional - for debugging)
  decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch (error) {
      return null;
    }
  }

  // Check if token is expired
  isTokenExpired(): boolean {
    const decoded = this.decodeToken();
    if (!decoded || !decoded.exp) return true;

    const expiryTime = decoded.exp * 1000; // Convert to milliseconds
    return Date.now() > expiryTime;
  }
}