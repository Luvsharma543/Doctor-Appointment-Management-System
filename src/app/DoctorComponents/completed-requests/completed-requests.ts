import { Component } from '@angular/core';
import { Appointment } from '../../Models/appointment';
import { Doctor } from '../../Services/doctor';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-completed-requests',
  imports: [DatePipe,CommonModule],
  templateUrl: './completed-requests.html',
  styleUrl: './completed-requests.css'
})
export class CompletedRequests {
  
  appointments:Appointment[] = [];
    
    constructor(private doctorService:Doctor){
       this.appointments=this.doctorService.appointments.filter(a=>a.status=='Completed');
        console.log(this.doctorService.appointments);
    }
  }                                                         