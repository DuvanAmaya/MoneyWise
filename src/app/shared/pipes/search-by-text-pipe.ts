import { Pipe, PipeTransform } from '@angular/core';
import { Transaccion } from '../../core/models/transaccion.model';

@Pipe({
  name: 'searchByText',
  standalone: false
})
export class SearchByTextPipe implements PipeTransform {
  transform(transacciones: Transaccion[], texto: string): Transaccion[] {
    // Si no hay lista o no hay texto escrito, devolvemos la lista completa
    if (!transacciones || !texto || texto.trim() === '') {
      return transacciones;
    }
    
    // Convertimos a minúsculas para que la búsqueda no sea sensible a mayúsculas
    const textoMinuscula = texto.toLowerCase();
    
    // Filtramos buscando en la categoría o en la descripción
    return transacciones.filter(t => 
      t.categoria.toLowerCase().includes(textoMinuscula) || 
      (t.descripcion && t.descripcion.toLowerCase().includes(textoMinuscula))
    );
  }
}