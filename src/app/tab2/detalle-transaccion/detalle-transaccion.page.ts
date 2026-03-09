import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TransaccionService } from '../../core/services/transaccion';
import { Transaccion } from '../../core/models/transaccion.model';
import { AlertController } from '@ionic/angular';



@Component({
  selector: 'app-detalle-transaccion',
  templateUrl: './detalle-transaccion.page.html',
  styleUrls: ['./detalle-transaccion.page.scss'],
  standalone: false
})
export class DetalleTransaccionPage implements OnInit {
  transaccion: Transaccion | undefined;

  // NUEVA VARIABLE PARA CONTROLAR EL MODAL
  isModalOpen = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private transaccionService: TransaccionService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    // 1. Atrapamos el ID que viene en la URL
    const id = this.route.snapshot.paramMap.get('id');
    
    // 2. Buscamos esa transacción específica en nuestro servicio
    if (id) {
      this.transaccionService.transacciones$.subscribe(transacciones => {
        this.transaccion = transacciones.find(t => t.id === id);
      });
    }
  }

  // 3. Función para eliminar directamente desde esta pantalla
  async confirmarEliminacion() {
    if (!this.transaccion) return;

    const alert = await this.alertController.create({
      header: '¿Eliminar transacción?',
      message: 'Esta acción borrará el registro para siempre.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Eliminar', 
          role: 'confirm', 
          handler: () => { 
            this.transaccionService.eliminarTransaccion(this.transaccion!.id);
            this.router.navigate(['/tabs/tab2']); // Volvemos al historial tras borrar
          } 
        }
      ]
    });
    await alert.present();
  }
}