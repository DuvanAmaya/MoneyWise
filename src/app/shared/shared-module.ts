import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TransactionItemComponent } from './components/transaction-item/transaction-item.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';
// 1. NUEVO: Importamos el componente del Dashboard
import { DashboardCardComponent } from './components/dashboard-card/dashboard-card.component'; 

// Importamos los Pipes
import { SearchByTextPipe } from './pipes/search-by-text-pipe';
import { FilterByTypePipe } from './pipes/filter-by-type-pipe';

import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { AmountDisplayComponent } from './components/amount-display/amount-display.component';

import { CurrencyFormatPipe } from './pipes/currency-format-pipe';
import { DateFormatPipe } from './pipes/date-format-pipe';
import { MonthNamePipe } from './pipes/month-name-pipe';
import { CategoryIconPipe } from './pipes/category-icon-pipe';
import { CategoryColorPipe } from './pipes/category-color-pipe';

import { InputFieldComponent } from './components/input-field/input-field.component';
import { SelectFieldComponent } from './components/select-field/select-field.component';
import { DateFieldComponent } from './components/date-field/date-field.component';

import { FilterByCategoryPipe } from './pipes/filter-by-category-pipe';
import { CategoryIconComponent } from './components/category-icon/category-icon.component';
import { CategoryBadgeComponent } from './components/category-badge/category-badge.component';
import { PhotoSelectorComponent } from './components/photo-selector/photo-selector.component';
import { PhotoPreviewComponent } from './components/photo-preview/photo-preview.component';

import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { PhotoGalleryModalComponent } from './components/photo-gallery-modal/photo-gallery-modal.component';

// Agrégalos en tu lista de declarations y exports junto a los otros pipes
@NgModule({
  declarations: [
    TransactionItemComponent,
    TransactionFormComponent,
    EmptyStateComponent,      
    AmountDisplayComponent,   
    DashboardCardComponent, // 2. NUEVO: Lo declaramos aquí
    SearchByTextPipe,
    CurrencyFormatPipe,
    CategoryIconPipe,
    DateFormatPipe, 
    CategoryColorPipe,
    MonthNamePipe,
    FilterByTypePipe,
    InputFieldComponent,
    SelectFieldComponent,
    DateFieldComponent,
    FilterByCategoryPipe,
    CategoryIconComponent,
    CategoryBadgeComponent,
    PhotoSelectorComponent,
    PhotoPreviewComponent,
    FilterBarComponent,
    PhotoGalleryModalComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    TransactionItemComponent,
    TransactionFormComponent,
    EmptyStateComponent,      
    AmountDisplayComponent,
    CategoryIconPipe, 
    CategoryColorPipe,  
    DashboardCardComponent, // 3. NUEVO: Lo exportamos para que Tab1 pueda verlo
    SearchByTextPipe,
    CurrencyFormatPipe, 
    DateFormatPipe, 
    MonthNamePipe,
    FilterByTypePipe,
    InputFieldComponent,
    SelectFieldComponent,
    DateFieldComponent,
    FilterByCategoryPipe,
    CategoryIconComponent,
    CategoryBadgeComponent,
    PhotoSelectorComponent,
    PhotoPreviewComponent,
    FilterBarComponent,            
    PhotoGalleryModalComponent
  ]
})
export class SharedModule { }