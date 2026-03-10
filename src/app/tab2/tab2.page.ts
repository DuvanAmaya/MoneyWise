import { Component, OnInit, ViewChild } from '@angular/core';
import { Transaccion } from '../core/models/transaccion.model';
import { IonModal, AlertController } from '@ionic/angular'; 
import { TransaccionService } from '../core/services/transaccion';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page implements OnInit {
  @ViewChild(IonModal) modal!: IonModal;
  transacciones: Transaccion[] = [];
  
  // Variable para saber qué transacción estamos tocando
  transaccionSeleccionada: Transaccion | null = null;

  // Variables para buscador y filtros
  textoBuscar: string = '';
  filtroTipo: string = 'todos';

  constructor(
    private transaccionService: TransaccionService,
    private alertController: AlertController,
    private router: Router   // 👈 inyectamos Router
  ) {}

  ngOnInit() {
    this.transaccionService.transacciones$.subscribe(datos => {
      this.transacciones = datos;
    });
  }

  // Ahora recibimos directamente el texto
  buscar(texto: string) {
    this.textoBuscar = texto;
  }

  // Ahora recibimos directamente el filtro
  cambiarFiltro(filtro: string) {
    this.filtroTipo = filtro;
  }

  // Se ejecuta al tocar el botón "+" gigante
  prepararNueva() {
    this.transaccionSeleccionada = null;
  }

  // Se ejecuta al deslizar hacia la derecha y darle al lápiz
  prepararEdicion(transaccion: Transaccion) {
    this.transaccionSeleccionada = transaccion;
    this.modal.present();
  }

  async guardarTransaccion(datosDelFormulario: any) {
    if (this.transaccionSeleccionada) {
      const transaccionEditada: Transaccion = {
        ...this.transaccionSeleccionada,
        ...datosDelFormulario
      };
      await this.transaccionService.editarTransaccion(transaccionEditada);
    } else {
      const nuevaTransaccion: Transaccion = {
        id: Math.random().toString(), 
        fecha: new Date().toISOString(), 
        tipo: datosDelFormulario.tipo,
        categoria: datosDelFormulario.categoria,
        monto: datosDelFormulario.monto,
        descripcion: datosDelFormulario.descripcion
      };
      await this.transaccionService.agregarTransaccion(nuevaTransaccion);
    }
    
    this.modal.dismiss();
  }

  async confirmarEliminacion(id: string) {
    const alert = await this.alertController.create({
      header: '¿Eliminar transacción?',
      message: 'Esta acción borrará el registro para siempre.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'confirm', handler: () => { this.transaccionService.eliminarTransaccion(id); } }
      ]
    });
    await alert.present();
  }

  // Función de navegación al detalle
  abrirDetalles(transaccion: Transaccion) {
    this.router.navigate(['/tabs/tab2/detalle', transaccion.id]);
  }
}