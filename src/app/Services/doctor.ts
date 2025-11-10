import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Auth } from './auth';
import { Appointment } from '../Models/appointment';
import { StatusDto } from '../Models/statusDto';

@Injectable({
  providedIn: 'root'
})
export class Doctor {
  
  private baseUrl = 'https://doctorAppointmentMgmt.bsite.net/api/Doctor';
    
  // private baseUrl = 'https://localhost:7122/api/Doctor';  

  doctorId : number =0;
  appointments: Appointment[] = [];
  constructor(private http:HttpClient,private authService:Auth){
    this.doctorId=this.authService.getCurrentLoggedInUser()?.id;
  }
  
  
  getDoctorAppointments(): Observable<any> {
    return this.http.get(`${this.baseUrl}/appointments/${this.doctorId}`)
    // .subscribe( {
    //   next: (response:any) => {
    //     return this.appointments = response;
    //     console.log("appointment",this.appointments);
    //   },      
    //   error: (err) => {
    //     console.error('Error loading appointments:', err);
    //   }
    // });
  }
  updateAppointmentStatus(appointmentId: number, status: StatusDto): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateAppointmentStatus/${appointmentId}`, status);
  }
}
