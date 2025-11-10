import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatientNavBar } from "./PatientComponents/patient-nav-bar/patient-nav-bar";
import { Auth } from './Services/auth';
import { CommonModule } from '@angular/common';
import { DoctorNavBar } from "./DoctorComponents/doctor-nav-bar/doctor-nav-bar";
import { AdminNavbar } from "./AdminComponents/admin-navbar/admin-navbar";
import { NgChartsConfiguration } from 'ng2-charts';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PatientNavBar, CommonModule, DoctorNavBar, AdminNavbar,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Hospital_Management_System');
  
  constructor(public auth:Auth) {}
}
