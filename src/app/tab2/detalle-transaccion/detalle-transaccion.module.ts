import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DetalleTransaccionPageRoutingModule } from './detalle-transaccion-routing.module';
import { DetalleTransaccionPage } from './detalle-transaccion.page';

// 1. IMPORTAMOS NUESTRA CAJA DE HERRAMIENTAS
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalleTransaccionPageRoutingModule,
    SharedModule // 2. LO AGREGAMOS AQUÍ
  ],
  declarations: [DetalleTransaccionPage]
})
export class DetalleTransaccionPageModule {}