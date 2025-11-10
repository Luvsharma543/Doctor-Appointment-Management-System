import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-patient-nav-bar',
  imports: [RouterLink],
  templateUrl: './patient-nav-bar.html',
  styleUrl: './patient-nav-bar.css'
})
export class PatientNavBar {
  
   constructor(public auth: Auth) {}

   logOut(){
    this.auth.logOut();
   }
}
