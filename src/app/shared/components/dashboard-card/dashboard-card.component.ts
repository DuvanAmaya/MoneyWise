import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-card',
  templateUrl: './dashboard-card.component.html',
  styleUrls: ['./dashboard-card.component.scss'],
  standalone: false
})
export class DashboardCardComponent {
  // Con @Input() le decimos a Angular que estos datos vendrán desde afuera
  @Input() titulo: string = '';
  @Input() monto: number = 0;
  @Input() tipo: 'ingreso' | 'gasto' | 'balance' = 'balance';
  @Input() icono: string = 'wallet-outline';

  constructor() {}
}