import { Component } from '@angular/core';
import { Appointment } from '../../Models/appointment';
import { CommonModule } from '@angular/common';
import { Admin } from '../../Services/admin';
import { Auth } from '../../Services/auth';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-admin-appointments',
  imports: [CommonModule],
  templateUrl: './admin-appointments.html',
  styleUrl: './admin-appointments.css'
})
export class AdminAppointments {
    appointments: Appointment[] = [];

    constructor(private authService:Auth,private adminService:Admin) {
    }

    ngOnInit(): void {
        this.loadAppointments();
    }
    loadAppointments(): void {
        const currentUser = this.authService.getCurrentLoggedInUser();
        if (currentUser) {
            this.adminService.getAllAppointments().subscribe({
                next: (response) => {
                    this.appointments = response;
                    console.log(this.appointments);
                },
                error: (err) => {
                    console.error('Error loading appointments:', err);
                }
            });
        }
    }
}