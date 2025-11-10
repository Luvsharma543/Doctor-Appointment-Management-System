import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment } from '../Models/appointment';
import { Feedback } from '../Models/feedBack';

@Injectable({
  providedIn: 'root'
})
export class Patient {
  
  private baseUrl = 'https://doctorAppointmentMgmt.bsite.net/api/Patient'; 

  // private baseUrl = 'https://localhost:7122/api/Patient'; 

  constructor(private http:HttpClient) { }

  getAllDoctors(): Observable<any> {
    return this.http.get(`${this.baseUrl}/doctors`);
  }
  getDoctorById(doctorId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/doctor/${doctorId}`);
  }
  bookAppointment(appointmentData: Appointment): Observable<any> {
    return this.http.post(`${this.baseUrl}/bookAppointment`, appointmentData);
  }
  getPatientAppointments(patientId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/appointments/${patientId}`);
  }
  provideFeedback(feedbackData: Feedback): Observable<any> { 
    return this.http.post(`${this.baseUrl}/provideFeedback`, feedbackData);
  }
  getFeedbacksForDoctor(doctorId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/feedbacks/${doctorId}`);
  }
  getAvgDoctorRating(doctorId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/averageRating/${doctorId}`);
  }
  
}
