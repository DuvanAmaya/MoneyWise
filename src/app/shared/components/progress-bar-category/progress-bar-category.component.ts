import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar-category',
  templateUrl: './progress-bar-category.component.html',
  styleUrls: ['./progress-bar-category.component.scss'],
  standalone: false
})
export class ProgressBarCategoryComponent {
  // Recibimos los datos exigidos por el requerimiento 
  @Input() categoria: string = ''; 
  @Input() porcentaje: number = 0; // Ionic espera un valor entre 0 y 1 (ej. 0.5 = 50%)
  @Input() color: string = 'primary'; 
  @Input() monto: number = 0; 

  constructor() {}
}