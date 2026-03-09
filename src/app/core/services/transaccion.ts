import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage'; 
import { Transaccion } from '../models/transaccion.model';

@Injectable({
  providedIn: 'root'
})
export class TransaccionService {
  
  private transaccionesSubject = new BehaviorSubject<Transaccion[]>([]);
  public transacciones$ = this.transaccionesSubject.asObservable();

  // Prefijo base para las llaves
  private readonly BASE_KEY = 'transacciones_';

  constructor(private storageService: StorageService) {
    this.cargarTransacciones();
  }

  // FUNCIÓN MÁGICA: Genera una llave única por usuario
  private async getUsuarioStorageKey(): Promise<string> {
    const usuario = await this.storageService.get('usuario_actual');
    // Si hay usuario, devolvemos 'transacciones_id123' o 'transacciones_email'
    return usuario ? `${this.BASE_KEY}${usuario.id || usuario.email}` : this.BASE_KEY;
  }

  // === CARGAR ===
  async cargarTransacciones() {
    const key = await this.getUsuarioStorageKey();
    const guardadas = await this.storageService.get(key) || [];
    this.transaccionesSubject.next(guardadas);
  }

  // === CREAR (Blindado) ===
  async agregarTransaccion(transaccion: Transaccion) {
    // Forzamos que el monto sea número real
    transaccion.monto = Number(transaccion.monto);

    const actuales = [...this.transaccionesSubject.value];
    actuales.unshift(transaccion);

    await this.actualizarEstado(actuales);
  }

  // === ELIMINAR ===
  async eliminarTransaccion(id: string) {
    const filtradas = this.transaccionesSubject.value.filter(t => t.id !== id);
    await this.actualizarEstado(filtradas);
  }

  // === EDITAR (Blindado) ===
  async editarTransaccion(transaccionEditada: Transaccion) {
    transaccionEditada.monto = Number(transaccionEditada.monto);

    const actuales = [...this.transaccionesSubject.value];
    const index = actuales.findIndex(t => t.id === transaccionEditada.id);

    if (index !== -1) {
      actuales[index] = transaccionEditada;
      await this.actualizarEstado(actuales);
    }
  }

  // Función auxiliar para guardar con llave dinámica
  private async actualizarEstado(nuevasTransacciones: Transaccion[]) {
    const key = await this.getUsuarioStorageKey();
    this.transaccionesSubject.next(nuevasTransacciones);
    await this.storageService.set(key, nuevasTransacciones);
  }
}