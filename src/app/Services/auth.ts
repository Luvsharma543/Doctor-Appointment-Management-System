import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private baseUrl = 'https://doctorAppointmentMgmt.bsite.net/api/Auth'; 

  // private baseUrl = 'https://localhost:7122/api/Auth'; 

  constructor(private http: HttpClient,private router: Router) {}
  
   login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials);
  }

  register(formData: FormData): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/register`, formData);
  }

  getCurrentLoggedInUser(){
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
  
  logOut(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigateByUrl('/login');
  }
}
