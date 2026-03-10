export interface Transaccion {
  id: string;
  tipo: 'ingreso' | 'gasto';
  categoria: string;
  monto: number;
  fecha: string;
  descripcion?: string;
  foto?: string; // <--- ¡NUEVO! Aquí guardaremos la imagen en texto (Base64)
}