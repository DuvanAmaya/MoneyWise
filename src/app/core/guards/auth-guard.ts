import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  // Inyectamos nuestro servicio de autenticación y el enrutador para poder redireccionar
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    // Le preguntamos al servicio si hay un usuario logueado
    if (this.authService.isUserAuthenticated) {
      return true; // ¡Tiene permiso, lo dejamos pasar!
    } else {
      // No tiene permiso. Lo mandamos directamente a la pantalla de login
      this.router.navigate(['/login']);
      return false; // Le bloqueamos el paso a las pestañas
    }
  }
  
}