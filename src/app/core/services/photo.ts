import { Injectable } from '@angular/core';
// Importamos las herramientas de Capacitor
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  constructor() { }

  // Esta función abrirá la cámara o la galería y devolverá la foto en formato texto (Base64)
  public async tomarFoto(): Promise<string | undefined> {
    try {
      const capturedPhoto = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl, // La queremos en formato texto largo para guardarla fácil en local
        source: CameraSource.Prompt, // Le pregunta al usuario si quiere usar la Cámara o la Galería
        quality: 90 // Buena calidad, pero sin pesar demasiado
      });

      return capturedPhoto.dataUrl; // Retornamos la imagen
    } catch (error) {
      console.log('El usuario canceló la foto o hubo un error', error);
      return undefined; // Si cancela, no devolvemos nada
    }
  }
}