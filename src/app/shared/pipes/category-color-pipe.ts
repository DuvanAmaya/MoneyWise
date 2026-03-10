import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryColor',
  standalone: false
})
export class CategoryColorPipe implements PipeTransform {
  transform(categoria: string): string {
    if (!categoria) return 'medium';
    
    const cat = categoria.toLowerCase();
    if (cat.includes('comida') || cat.includes('aliment')) return 'warning';
    if (cat.includes('transporte') || cat.includes('viaje')) return 'tertiary';
    if (cat.includes('salario') || cat.includes('sueldo')) return 'success';
    if (cat.includes('ocio') || cat.includes('diversion')) return 'secondary';
    if (cat.includes('salud') || cat.includes('medico')) return 'danger';
    if (cat.includes('ropa') || cat.includes('compras')) return 'primary';
    
    return 'medium'; // Color por defecto
  }
}