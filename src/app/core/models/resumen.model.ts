// Exportamos la estructura de las barras de progreso
export interface CategoriaResumen {
  nombre: string;
  monto: number;
  porcentaje: number;
  color: string;
}

// Exportamos la estructura total del Dashboard
export interface ResumenFinanciero {
  saldoTotal: number;
  ingresosMes: number;
  gastosMes: number;
  categorias: CategoriaResumen[];
}