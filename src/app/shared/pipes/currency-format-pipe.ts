import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormat',
  standalone: false
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: any): string { // Recibe 'any' en lugar de 'number'
    if (value == null || value === '') return '$ 0.00';
    
    // 1. Forzamos a que sea un número matemático real
    const numeroReal = Number(value);
    
    // 2. Si por alguna razón el texto contenía letras y falló, devolvemos 0
    if (isNaN(numeroReal)) return '$ 0.00';
    
    // 3. Aplicamos el formato sin miedo
    return '$ ' + numeroReal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
}