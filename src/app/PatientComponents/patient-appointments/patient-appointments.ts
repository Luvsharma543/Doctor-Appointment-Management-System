import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Appointment } from '../../Models/appointment';
import { Auth } from '../../Services/auth';
import { Patient } from '../../Services/patient';
import { RouterLink } from "@angular/router";
import { Payment } from '../../Services/payment';

declare var Razorpay: any;

@Component({
  selector: 'app-patient-appointments',
  imports: [CommonModule, RouterLink], 
  templateUrl: './patient-appointments.html',
  styleUrl: './patient-appointments.css'
})
export class PatientAppointments {
  appointments: Appointment[] = [];

  constructor(private authService:Auth,private patientService:Patient,private paymentService:Payment) {}

  ngOnInit(): void {
    this.loadAppointments();
  }
  
  loadAppointments(): void {
    const currentUser = this.authService.getCurrentLoggedInUser();
    if (currentUser) {
      this.patientService.getPatientAppointments(currentUser.id).subscribe({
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

  // Payment Integration

   pay(appointmentId: number, amount: number) {
    // Step 1️⃣ Create Razorpay Order from backend
    this.paymentService.createOrder({ appointmentId, amount }).subscribe((res: any) => {
      console.log('Order Created:', res);
      const options = {
        key: 'rzp_test_X3Lg7L57herVXe', 
        amount: res.amount,       
        currency: res.currency,
        name: 'Hospital Management System',
        description: 'Doctor Appointment Fee',
        order_id: res.orderId,                  // Razorpay orderId from backend

        handler: (response: any) => {
          // Step 2️⃣ Verify payment with backend
          console.log('Payment Response:', response);
          const verifyReq = {
           
            paymentId: response.razorpay_payment_id,
           
            appointmentId: appointmentId
          };

          console.log('Verifying Payment with:', verifyReq);
          this.paymentService.verifyPayment(verifyReq).subscribe((verifyRes: any) => {
            if (verifyRes.success) {
              alert('✅ Payment Successful! Appointment marked as completed.');
            } else {
              alert('❌ Payment verification failed.');
            }
          });
        },

        prefill: {
          name: 'Patient Name',
          email: 'patient@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#3399cc'
        }
      };

      const razorpay = new Razorpay(options);
      razorpay.open();
    });
  }
}
