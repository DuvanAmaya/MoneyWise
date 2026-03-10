import { Component, Output, EventEmitter } from '@angular/core';
import { CameraService } from '../../../core/services/camera'; // Asegúrate de que la ruta sea correcta

@Component({
  selector: 'app-photo-selector',
  templateUrl: './photo-selector.component.html',
  standalone: false
})
export class PhotoSelectorComponent {
  
  @Output() photoCaptured = new EventEmitter<string>();

  // Inyectamos nuestro nuevo servicio
  constructor(private cameraService: CameraService) {}

  async tomarFoto() {
    // Usamos el servicio y esperamos la foto procesada
    const fotoProcesada = await this.cameraService.tomarFotoYGuardar();
    
    // Si el usuario no canceló y tenemos la foto, le "gritamos" al formulario
    if (fotoProcesada) {
      this.photoCaptured.emit(fotoProcesada);
    }
  }
}