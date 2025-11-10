import { Component } from '@angular/core';
import { Admin } from '../../Services/admin';
import { Auth } from '../../Services/auth';
import { Doctor } from '../../Models/doctor';
import { Feedback } from '../../Models/feedBack';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-doctors',
  imports: [FormsModule,CommonModule],
  templateUrl: './admin-doctors.html',
  styleUrl: './admin-doctors.css'
})
export class AdminDoctors {
  constructor(private adminService:Admin,private authService:Auth) {}
    doctors:Doctor[] = [];
    doctors2:Doctor[] = [];
    doctorId:number = 0;
    selectedDoctor: Doctor | null = null;
    selectedSpeciality: string = '';
    message: string = '';
    detail: string = '';
    feedbacks:Feedback[] = [];
    newComment: string = '';
    selectedRating: number = 0;
    stars = [1, 2, 3, 4, 5];
  
    ngOnInit(): void {
      this.loadDoctors();
    }
    
  
    loadDoctors(): void {
      this.adminService.getAllDoctors().subscribe({
        next: (response) => {
          this.doctors = response;
          this.doctors2 = this.doctors;
          console.log(this.doctors);
        },
        error: (err) => {
          console.error('Error loading doctors:', err);
        }
      });
    }
  
    filter(): void {
      console.log("speciality",this.selectedSpeciality);
      if (!this.selectedSpeciality) {
        this.loadDoctors();
        return;
      }
      else
       {
        this.doctors2 = this.doctors.filter(doctor => doctor.specialty?.toLowerCase() == this.selectedSpeciality.toLowerCase());
       }
       console.log(this.doctors2);
    }
  
}
