import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryIcon',
  standalone: false
})
export class CategoryIconPipe implements PipeTransform {
  transform(categoria: string): string {
    if (!categoria) return 'help-circle-outline';
    
    const cat = categoria.toLowerCase();
    if (cat.includes('comida') || cat.includes('aliment')) return 'restaurant-outline';
    if (cat.includes('transporte') || cat.includes('viaje')) return 'bus-outline';
    if (cat.includes('salario') || cat.includes('sueldo')) return 'cash-outline';
    if (cat.includes('ocio') || cat.includes('diversion')) return 'game-controller-outline';
    if (cat.includes('salud') || cat.includes('medico')) return 'medkit-outline';
    if (cat.includes('ropa') || cat.includes('compras')) return 'cart-outline';
    
    return 'pricetag-outline'; // Ícono por defecto
  }
}