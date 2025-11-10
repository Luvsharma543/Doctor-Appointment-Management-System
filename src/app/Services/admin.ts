import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Admin {
  
    private baseUrl = 'https://doctorAppointmentMgmt.bsite.net/api/Admin';

   //  private baseUrl = 'https://localhost:7122/api/Admin';
    
     constructor(private http: HttpClient) {}

     removeDoctor(doctorId: number): Observable<any> {
        return this.http.delete(`${this.baseUrl}/removeDoctor/${doctorId}`);
     }
     getAllDoctors(): Observable<any> {
        return this.http.get(`${this.baseUrl}/doctors`);
     }
     editDoctor(doctorId: number, data: any): Observable<any> {
        return this.http.put(`${this.baseUrl}/editDoctor/${doctorId}`, data);
     }
     getAllPatients(): Observable<any> {
        return this.http.get(`${this.baseUrl}/patients`);
     }
     getAllAppointments(): Observable<any> {
        return this.http.get(`${this.baseUrl}/appointments`);
     }
     getdoctorFeedbacks(doctorId: number): Observable<any> {
        return this.http.get(`${this.baseUrl}/feedbacks/${doctorId}`);
     }
}
