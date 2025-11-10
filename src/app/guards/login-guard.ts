import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../Services/auth';

export const loginGuard: CanActivateFn = (route, state) => {
  
  const authService = inject(Auth);
    const router = inject(Router);
  
    if (authService.isLoggedIn()) {
      return false;
    } else {
      router.navigate(['/login']);
      return true;
    }
};
