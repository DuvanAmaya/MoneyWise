import { Injectable } from '@angular/core';
import { StorageService } from './storage'; // Nuestra base de datos
import { User } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { TransaccionService } from './transaccion'; //  Importamos el servicio

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuth = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuth.asObservable();

  constructor(
    private storageService: StorageService, 
    private router: Router,
    private transaccionService: TransaccionService //  Inyectamos aquí
  ) {
    this.checkSession();
  }

  async checkSession() {
    const user = await this.storageService.get('usuario_actual');
    if (user) {
      this.isAuth.next(true);
      // Si ya había sesión, cargamos las transacciones de ese usuario
      await this.transaccionService.cargarTransacciones();
    }
  }

  async register(user: User): Promise<boolean> {
    const users: User[] = await this.storageService.get('usuarios_registrados') || [];
    const existe = users.find(u => u.email === user.email);
    if (existe) return false;

    users.push(user);
    await this.storageService.set('usuarios_registrados', users);

    await this.storageService.set('usuario_actual', user);
    this.isAuth.next(true);

    //  Recargamos transacciones para este nuevo usuario
    await this.transaccionService.cargarTransacciones();

    return true;
  }

  async login(email: string, password: string): Promise<boolean> {
    const users: User[] = await this.storageService.get('usuarios_registrados') || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      await this.storageService.set('usuario_actual', user);
      this.isAuth.next(true);

      //  Recargamos transacciones para este usuario
      await this.transaccionService.cargarTransacciones();

      return true;
    }
    return false;
  }

  async logout() {
    await this.storageService.set('usuario_actual', null);
    this.isAuth.next(false);

    //  Al cerrar sesión, limpiamos transacciones (carga genérica)
    await this.transaccionService.cargarTransacciones();

    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  get isUserAuthenticated(): boolean {
    return this.isAuth.value;
  }
}