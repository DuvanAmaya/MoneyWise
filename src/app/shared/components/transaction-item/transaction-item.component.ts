import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Transaccion } from '../../../core/models/transaccion.model';
import { IonItemSliding } from '@ionic/angular';

@Component({
  selector: 'app-transaction-item',
  templateUrl: './transaction-item.component.html',
  styleUrls: ['./transaction-item.component.scss'],
  standalone: false
})
export class TransactionItemComponent {
  @Input() transaccion!: Transaccion;
  @Output() onDelete = new EventEmitter<string>();
  @Output() onEdit = new EventEmitter<Transaccion>();
  
  // NUEVO EVENTO: Para ver el detalle completo
  @Output() onView = new EventEmitter<Transaccion>();

  eliminar() { this.onDelete.emit(this.transaccion.id); }

  editar(slidingItem: IonItemSliding) {
    this.onEdit.emit(this.transaccion);
    slidingItem.close();
  }

  // NUEVA FUNCIÓN: Se ejecuta al tocar la tarjeta
  verDetalles() {
    this.onView.emit(this.transaccion);
  }
}