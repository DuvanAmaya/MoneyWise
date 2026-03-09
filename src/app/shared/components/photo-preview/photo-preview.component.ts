import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-photo-preview',
  templateUrl: './photo-preview.component.html',
  standalone: false
})
export class PhotoPreviewComponent {
  @Input() photoUrl!: string;
  @Output() onRemove = new EventEmitter<void>(); // Megáfono para avisar que se borró
}