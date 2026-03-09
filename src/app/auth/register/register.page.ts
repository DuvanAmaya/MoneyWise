import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {
  registerForm: FormGroup;
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Añadimos el campo "nombre" a las reglas
    this.registerForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  async registrarse() {
    if (this.registerForm.valid) {
      // Extraemos todo el objeto del usuario (nombre, email, password)
      const nuevoUsuario = this.registerForm.value;
      
      // Intentamos registrarlo en la base de datos
      const exito = await this.authService.register(nuevoUsuario);

      if (exito) {
        // ¡Registro exitoso! 
        this.mensajeError = '';
        this.registerForm.reset();
        // El servicio ya nos autorizó, así que pasamos directo al Dashboard
        this.router.navigate(['/tabs']);
      } else {
        // Falló porque el correo ya existe en la base de datos
        this.mensajeError = 'Este correo ya está registrado. Intenta iniciar sesión.';
      }
    }
  }
}