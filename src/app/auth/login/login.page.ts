import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth'; // Asegúrate de que la ruta sea correcta

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Definimos las reglas: El correo debe tener un "@" (email) y la clave mínimo 6 letras
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  async iniciarSesion() {
    if (this.loginForm.valid) {
      // Extraemos los datos del formulario
      const { email, password } = this.loginForm.value;
      
      // Le preguntamos al servicio si las credenciales coinciden con la base de datos
      const exito = await this.authService.login(email, password);

      if (exito) {
        // ¡Login exitoso! Limpiamos errores y entramos a la app
        this.mensajeError = '';
        this.loginForm.reset();
        this.router.navigate(['/tabs']);
      } else {
        // Falló el login (no existe el usuario o la clave está mal)
        this.mensajeError = 'Correo o contraseña incorrectos. Si no tienes cuenta, regístrate primero.';
      }
    }
  }
}