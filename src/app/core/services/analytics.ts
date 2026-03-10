import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TransaccionService } from './transaccion';
import { ResumenFinanciero, CategoriaResumen } from '../models/resumen.model';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  
  // Creamos un BehaviorSubject para emitir el resumen ya calculado
  private resumenSubject = new BehaviorSubject<ResumenFinanciero>({
    saldoTotal: 0, ingresosMes: 0, gastosMes: 0, categorias: []
  });
  
  public resumen$ = this.resumenSubject.asObservable();
  private colores = ['primary', 'tertiary', 'success', 'warning', 'danger', 'secondary'];

  constructor(private transaccionService: TransaccionService) {
    // Escuchamos cualquier cambio en la base de datos y recalculamos todo al instante
    this.transaccionService.transacciones$.subscribe(transacciones => {
      this.calcularAnaliticas(transacciones);
    });
  }

  private calcularAnaliticas(transacciones: any[]) {
    let ingresos = 0;
    let gastos = 0;
    const mapaCategorias = new Map<string, number>();

    // Sumamos ingresos y gastos
    transacciones.forEach(t => {
      if (t.tipo === 'ingreso') ingresos += t.monto;
      else if (t.tipo === 'gasto') {
        gastos += t.monto;
        // Agrupamos por categoría
        const actual = mapaCategorias.get(t.categoria) || 0;
        mapaCategorias.set(t.categoria, actual + t.monto);
      }
    });

    // Calculamos los porcentajes
    const categoriasProcesadas: CategoriaResumen[] = [];
    let colorIndex = 0;

    mapaCategorias.forEach((monto, nombre) => {
      categoriasProcesadas.push({
        nombre, monto,
        porcentaje: gastos > 0 ? (monto / gastos) : 0,
        color: this.colores[colorIndex % this.colores.length]
      });
      colorIndex++;
    });

    // Ordenamos de mayor a menor gasto
    categoriasProcesadas.sort((a, b) => b.monto - a.monto);

    // Emitimos el resultado final
    this.resumenSubject.next({
      saldoTotal: ingresos - gastos,
      ingresosMes: ingresos,
      gastosMes: gastos,
      categorias: categoriasProcesadas
    });
  }
}