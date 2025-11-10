import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
   email: string = '';
   password: string = '';
   
   constructor(private auth: Auth,private router:Router) {}

    onlogin() {
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        console.log(res);
        
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

        if(this.auth.getCurrentLoggedInUser()!=null && this.auth.getCurrentLoggedInUser().role == 'Patient'){
            this.router.navigateByUrl('/patientDoctors');
        }
         if(this.auth.getCurrentLoggedInUser()!=null && this.auth.getCurrentLoggedInUser().role == 'Doctor'){
            this.router.navigateByUrl('/dashboard');
        }
        if(this.auth.getCurrentLoggedInUser()!=null && this.auth.getCurrentLoggedInUser().role == 'Admin'){
            this.router.navigateByUrl('/adminDoctors');
        }
       
        alert('Login successful');
      },
      error: (err) =>{
        console.log(err);
         alert('Invalid credentials')
      }
    });
  }
}


