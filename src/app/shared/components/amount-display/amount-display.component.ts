import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-amount-display',
  templateUrl: './amount-display.component.html',
  styleUrls: ['./amount-display.component.scss'],
  standalone: false
})
export class AmountDisplayComponent {
  @Input() amount!: number;
  @Input() type: 'ingreso' | 'gasto' | 'balance' = 'balance';
  @Input() size: 'small' | 'medium' | 'large' = 'medium'; // Para cambiar el tamaño de la letra
}