import { Component } from '@angular/core';
import { App } from '../../app';
import { Appointment } from '../../Models/appointment';
import { Doctor } from '../../Services/doctor';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-accepted-requests',
  imports: [DatePipe,CommonModule],
  templateUrl: './accepted-requests.html',
  styleUrl: './accepted-requests.css'
})
export class AcceptedRequests {
  appointments:Appointment[] = [];

  constructor(private doctorService:Doctor){
     this.appointments=this.doctorService.appointments.filter(a=>a.status=='Accepted');
      console.log(this.doctorService.appointments);
  }
}