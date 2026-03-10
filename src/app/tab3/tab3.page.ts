import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth';
import { AlertController } from '@ionic/angular';
import { StorageService } from '../core/services/storage';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false
})
export class Tab3Page implements OnInit {
  usuario: any; // Aquí guardaremos el usuario actual

  constructor(
    private authService: AuthService,
    private alertController: AlertController,
    private storage: StorageService
  ) {}

  async ngOnInit() {
    // Traemos al usuario que guardamos en el login
    this.usuario = await this.storage.get('usuario_actual');
  }

  async confirmarCerrarSesion() {
    const alert = await this.alertController.create({
      header: 'Cerrar Sesión',
      message: '¿Estás seguro de que quieres salir?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Salir',
          cssClass: 'alert-button-confirm',
          handler: () => {
            this.authService.logout();
          }
        }
      ]
    });

    await alert.present();
  }
}