import { Component } from '@angular/core';
import { Patient } from '../../Services/patient';
import { Doctor } from '../../Models/doctor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../Services/auth';
import { Appointment } from '../../Models/appointment';
import { Feedback } from '../../Models/feedBack';
declare var bootstrap: any;

@Component({
  selector: 'app-patient-doctors',
  imports: [CommonModule,FormsModule],
  templateUrl: './patient-doctors.html',
  styleUrl: './patient-doctors.css'
})
export class PatientDoctors {

  constructor(private patientService:Patient,private authService:Auth) {}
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
    this.patientService.getAllDoctors().subscribe({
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

  openModal(doctor:Doctor) {
    this.selectedDoctor = doctor;
    const modal = new bootstrap.Modal(document.getElementById('appointmentModal'));
    modal.show();
  }

  bookAppointment() {
    if (!this.selectedDoctor) return;
    const appointmentData:Appointment = {
      doctorId: this.selectedDoctor.id!,
      userId: this.authService.getCurrentLoggedInUser().id,
      date: new Date().toISOString(),
      status: 'Requested',
      message: this.message,
      detail: this.detail,
    };  
    this.patientService.bookAppointment(appointmentData).subscribe({
      next: (response) => {
        alert("Appointment booked successfully!");
        console.log(response);
      },
      error: (err) => {
        alert(err.error);
        console.error('Error booking appointment:', err);
      }
    });
  }

  // Additional methods for feedback can be added here

   openFeedbackModal(doctor:Doctor) {
    this.doctorId = doctor.id!;
    const modal = new bootstrap.Modal(document.getElementById('feedbackModal'));
    this.loadFeedbacks(doctor.id!);
    modal.show();
  }

  loadFeedbacks(doctorId: number): void {
    this.doctorId = doctorId;
    this.patientService.getFeedbacksForDoctor(doctorId).subscribe({
      next: (response) => {
        this.feedbacks = response;
        console.log(this.feedbacks);      
      },
      error: (err) => {
        console.error('Error loading feedbacks:', err);
      }
    });
  }
  // When star clicked
  selectRating(rating: number) {
    this.selectedRating = rating;
  }

  // Submit feedback
  submitFeedback() {
    if (!this.newComment || this.selectedRating === 0) {
      alert('Please give a rating and comment.');
      return;
    }

    const feedbackData: Feedback = {
      doctorId: this.doctorId,
      userId: this.authService.getCurrentLoggedInUser().id,
      comment: this.newComment,
      rating: this.selectedRating,
    };
    console.log("feeback data",feedbackData);
    this.patientService.provideFeedback(feedbackData).subscribe({
      next: () => {
        this.newComment = '';
        this.selectedRating = 0;
        this.loadFeedbacks(this.doctorId); // Refresh feedback list
        alert('Feedback submitted successfully!');
      },
      error: (err) => {
        console.error('Error submitting feedback:', err),
        alert(err.error);
      }
    });
  }
}


