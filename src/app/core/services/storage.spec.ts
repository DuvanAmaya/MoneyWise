import { TestBed } from '@angular/core/testing';
// 1. Importamos el módulo de Ionic Storage para que el test funcione
import { IonicStorageModule } from '@ionic/storage-angular';

// 2. Cambiamos el nombre importado a StorageService
import { StorageService } from './storage';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // 3. Agregamos el módulo aquí para simular el entorno real
      imports: [IonicStorageModule.forRoot()]
    });
    service = TestBed.inject(StorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});