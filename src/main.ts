import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// NUEVO 1: Importamos los elementos de la cámara web
import { defineCustomElements } from '@ionic/pwa-elements/loader';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));

// NUEVO 2: Inicializamos la interfaz de la cámara
defineCustomElements(window);