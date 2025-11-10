import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-navbar',
  imports: [RouterLink],
  templateUrl: './admin-navbar.html',
  styleUrl: './admin-navbar.css'
})
export class AdminNavbar {
constructor(public auth: Auth) {}

   logOut(){
    this.auth.logOut();
   }
}
