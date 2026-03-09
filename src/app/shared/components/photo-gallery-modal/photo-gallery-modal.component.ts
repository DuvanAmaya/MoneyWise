import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-photo-gallery-modal',
  templateUrl: './photo-gallery-modal.component.html',
  standalone: false
})
export class PhotoGalleryModalComponent {
  @Input() photoUrl: string | undefined;
  @Output() onClose = new EventEmitter<void>(); // Para avisar que queremos cerrar
}