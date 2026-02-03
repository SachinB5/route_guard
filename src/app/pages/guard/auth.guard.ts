import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router);
  let data = localStorage.getItem('logindata');
  if (data != null) {
    return true;
  } else {
    router.navigateByUrl('login');
    return false;
  }
};
