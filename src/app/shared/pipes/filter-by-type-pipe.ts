import { Pipe, PipeTransform } from '@angular/core';
import { Transaccion } from '../../core/models/transaccion.model';

@Pipe({
  name: 'filterByType',
  standalone: false
})
export class FilterByTypePipe implements PipeTransform {
  transform(transacciones: Transaccion[], tipo: string): Transaccion[] {
    // Si queremos ver "todos", devolvemos la lista intacta
    if (!transacciones || !tipo || tipo === 'todos') {
      return transacciones;
    }
    
    // Si no, filtramos solo los que coincidan con 'ingreso' o 'gasto'
    return transacciones.filter(t => t.tipo === tipo);
  }
}