import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  standalone: false
})
export class FilterBarComponent {
  @Input() filtroActual: string = 'todos';
  
  // Megáfonos para avisarle al Tab 2 qué escribió o qué botón tocó el usuario
  @Output() onSearch = new EventEmitter<string>();
  @Output() onFilterChange = new EventEmitter<string>();

  buscar(event: any) {
    this.onSearch.emit(event.detail.value);
  }

  cambiarFiltro(event: any) {
    this.onFilterChange.emit(event.detail.value);
  }
}