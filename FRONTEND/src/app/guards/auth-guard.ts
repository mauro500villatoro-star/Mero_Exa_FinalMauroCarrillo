import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard = () => {
  const router = inject(Router);

  const logeado = localStorage.getItem('estalogeado');

  if (logeado === 'true') {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
