import { Pipe, PipeTransform } from '@angular/core';
import { Transaccion } from '../../core/models/transaccion.model';

@Pipe({
  name: 'filterByCategory',
  standalone: false
})
export class FilterByCategoryPipe implements PipeTransform {
  transform(transacciones: Transaccion[], categoria: string): Transaccion[] {
    // Si no hay transacciones o no se especifica categoría, devolvemos todo
    if (!transacciones || !categoria || categoria.trim() === '' || categoria.toLowerCase() === 'todas') {
      return transacciones;
    }
    
    // Filtramos buscando coincidencias en el nombre de la categoría
    const termino = categoria.toLowerCase().trim();
    return transacciones.filter(t => t.categoria.toLowerCase().includes(termino));
  }
}