import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../core/services/analytics';
import { ResumenFinanciero } from '../core/models/resumen.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false
})
export class Tab1Page implements OnInit {
  
  // Una sola variable para guardar todo el resumen
  resumen: ResumenFinanciero | null = null;

  // Solo inyectamos el nuevo AnalyticsService
  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit() {
    // Nos suscribimos a los datos ya masticados y listos para mostrar
    this.analyticsService.resumen$.subscribe(datosProcesados => {
      this.resumen = datosProcesados;
    });
  }
}