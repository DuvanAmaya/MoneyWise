import { Component } from '@angular/core';
import { StorageService } from './core/services/storage';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent {
  constructor(private storageService: StorageService) {}
}
