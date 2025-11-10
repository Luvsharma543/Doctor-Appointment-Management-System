import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Payment {
  constructor(private http: HttpClient) {}

  private baseUrl = 'https://doctorAppointmentMgmt.bsite.net/api/Payments';

  // private baseUrl = 'https://localhost:7122/api/Payments'; 

  createOrder(data: { appointmentId: number; amount: number }): Observable<any> {
    return this.http.post(`${this.baseUrl}/create-order`, data);
  }

  // 2️⃣ Verify Razorpay Payment
  verifyPayment(data: {  paymentId: string; appointmentId: number }): Observable<any> {
    return this.http.post(`${this.baseUrl}/verify`, data);
  }
}
