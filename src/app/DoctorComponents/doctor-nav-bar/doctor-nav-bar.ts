import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { Doctor } from '../../Services/doctor';
import { Appointment } from '../../Models/appointment';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-doctor-nav-bar',
  imports: [RouterLink],
  templateUrl: './doctor-nav-bar.html',
  styleUrl: './doctor-nav-bar.css'
})
export class DoctorNavBar {
 
 constructor(public auth: Auth,private doctorService:Doctor) {}

   logOut(){
    this.auth.logOut();
   }
   
}
