import { Routes } from '@angular/router';
import { Login } from './AuthComponents/login/login';
import { Register } from './AuthComponents/register/register';
import { PatientDoctors } from './PatientComponents/patient-doctors/patient-doctors';
import { PatientAppointments } from './PatientComponents/patient-appointments/patient-appointments';
import { Requests } from './DoctorComponents/requests/requests';
import { RegisterDoctor } from './AdminComponents/register-doctor/register-doctor';
import { AdminAppointments } from './AdminComponents/admin-appointments/admin-appointments';
import { AcceptedRequests } from './DoctorComponents/accepted-requests/accepted-requests';
import { CompletedRequests } from './DoctorComponents/completed-requests/completed-requests';
import { AdminDoctors } from './AdminComponents/admin-doctors/admin-doctors';
import { patientGuard } from './guards/patient-guard';
import { authGuard } from './guards/auth-guard';
import { doctorGuard } from './guards/doctor-guard';
import { adminGuard } from './guards/admin-guard';
import { Auth } from './Services/auth';
import { DoctorDashboard } from './DoctorComponents/doctor-dashboard/doctor-dashboard';
import { loginGuard } from './guards/login-guard';

export const routes: Routes = [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
     { path: 'login', component: Login}, 
     { path: 'register', component: Register},
     // Patient Routes
     {path:'patientDoctors',component:PatientDoctors, canActivate:[patientGuard,authGuard]},
     {path:'patientAppointments',component:PatientAppointments,canActivate:[patientGuard,authGuard]},
     // Doctor Routes
     {path:'requests',component:Requests,canActivate:[authGuard,doctorGuard]},
     {path:'acceptedRequests',component:AcceptedRequests,canActivate:[authGuard,doctorGuard]},
     {path:'completedRequests',component:CompletedRequests,canActivate:[authGuard,doctorGuard]},
     {path:'dashboard',component:DoctorDashboard,canActivate:[authGuard,doctorGuard]},
     // Admin Routes
     {path:'registerDoctor',component:RegisterDoctor,canActivate:[authGuard,adminGuard]},
     {path:'adminAppointments',component:AdminAppointments,canActivate:[authGuard,adminGuard]},
     {path:'adminDoctors',component:AdminDoctors,canActivate:[authGuard,adminGuard]},
     
     
     
];
