import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-doctor',
  imports: [FormsModule,RouterLink],
  templateUrl: './register-doctor.html',
  styleUrl: './register-doctor.css'
})
export class RegisterDoctor {
   fullName: string = '';
    email: string = '';
    password: string = '';
    profileImage: File | null = null;
    phoneNo: string = '';
    speciality: string = '';
    experience: number | null = null;
    qualification: string = '';
    fees: number | null = null;
    age: number | null = null;
    gender: string = '';
    street: string = '';
    city: string = '';
    state: string = '';
    role: string = 'Doctor'; // Default role

    constructor(private auth: Auth,private router:Router) {}

    onRegister() {
        const formData = new FormData();
        formData.append('fullName', this.fullName);
        formData.append('email', this.email);
        formData.append('password', this.password);
        formData.append('phoneNo', this.phoneNo);
        formData.append('role', this.role);
        if (this.profileImage) {
            formData.append('profileImage', this.profileImage);
        }
        formData.append('specialty', this.speciality);
        if (this.experience !== null) {
            formData.append('experience', this.experience.toString());
        }
        formData.append('qualification', this.qualification);
        if (this.age !== null) {
            formData.append('age', this.age.toString());
        } 
        if (this.fees !== null) {
            formData.append('fees', this.fees.toString());
        }
        formData.append('gender', this.gender);
        formData.append('street', this.street);
        formData.append('city', this.city);
        formData.append('state', this.state);
        this.auth.register(formData).subscribe({
            next: (res) => {
                alert('Registration successful');
                this.router.navigateByUrl('/login');
            },
            error: (err) => alert('Registration failed')
        });
    }
    onFileChange(event: any) {
        this.profileImage = event.target.files[0];
    }

}