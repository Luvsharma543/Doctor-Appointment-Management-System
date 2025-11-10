import { CanActivateFn } from '@angular/router';
import { Auth } from '../Services/auth';
import { inject } from '@angular/core';

export const doctorGuard: CanActivateFn = (route, state) => {
   const authService = inject(Auth);
  if(authService.isLoggedIn() && authService.getCurrentLoggedInUser()?.role === 'Doctor'){
    return true;
  } else {
    return false;
  }
};
