import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

    fullName: string = '';
    email: string = '';
    password: string = '';
    profileImage: File | null = null;
    phoneNo: string = '';
    speciality: string = '';
    experience: number | null = null;
    qualification: string = '';
    age: number | null = null;
    gender: string = '';
    street: string = '';
    city: string = '';
    state: string = '';
    role: string = 'Patient'; // Default role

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
        formData.append('speciality', this.speciality);
        if (this.experience !== null) {
            formData.append('experience', this.experience.toString());
        }
        formData.append('qualification', this.qualification);
        if (this.age !== null) {
            formData.append('age', this.age.toString());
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
