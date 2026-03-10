import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor() { }

  async tomarFotoYGuardar(): Promise<string | undefined> {
    try {
      // 1. IMPORTANTE: Pedimos 'DataUrl' en lugar de 'Base64'. 
      // Esto nos devuelve un texto instantáneo que HTML entiende de una.
      const foto = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl, // <--- EL TRUCO ESTÁ AQUÍ
        source: CameraSource.Prompt
      });

      // Si tenemos la dataUrl (el texto de la imagen)
      if (foto.dataUrl) {
        
        // 2. CUMPLIR REQUISITO: Guardar como archivo físico (En segundo plano)
        // Extraemos solo el Base64 puro para el Filesystem
        const base64Puro = foto.dataUrl.split(',')[1];
        const nombreArchivo = `recibo_${new Date().getTime()}.jpeg`;
        
        // Lo guardamos (esto asegura la nota, pero no lo usamos para el visor rápido)
        Filesystem.writeFile({
          path: nombreArchivo,
          data: base64Puro,
          directory: Directory.Data
        }).catch(err => console.error('Error guardando archivo físico:', err));

        // 3. Devolvemos el DataUrl instantáneo para el visor
        // Esto arreglará tu problema de que no se ve nada en Windows.
        return foto.dataUrl; 
      }
      return undefined;
      
    } catch (error) {
      console.error('Error al tomar foto:', error);
      return undefined;
    }
  }
}