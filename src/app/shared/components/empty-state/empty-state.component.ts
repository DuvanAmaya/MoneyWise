import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss'],
  standalone: false
})
export class EmptyStateComponent {
  @Input() icon: string = 'folder-open-outline'; // Ícono por defecto
  @Input() title: string = 'No hay datos';
  @Input() message: string = 'Aún no hay registros para mostrar.';
}