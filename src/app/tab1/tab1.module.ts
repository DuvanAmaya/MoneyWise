import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab1Page } from './tab1.page';
import { Tab1PageRoutingModule } from './tab1-routing.module';

// 1. Importamos la caja de herramientas
import { SharedModule } from '../shared/shared-module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    Tab1PageRoutingModule,
    SharedModule // 2. Agregamos SharedModule aquí
  ],
  declarations: [Tab1Page]
})
export class Tab1PageModule {}