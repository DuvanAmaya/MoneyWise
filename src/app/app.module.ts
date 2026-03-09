

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// 1. AQUÍ PONES EL IMPORT EN LA PARTE SUPERIOR
import { CoreModule } from './core/core-module';

// Aqui el modulo importado del storage ion
import { IonicStorageModule } from '@ionic/storage-angular'; 



@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    //Lo agregamos aqui con .forRoot
    IonicStorageModule.forRoot(),
    CoreModule
    
  ],
  
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}
