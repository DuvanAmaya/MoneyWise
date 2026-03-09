import { Component, Output, EventEmitter, Input, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Transaccion } from '../../../core/models/transaccion.model';
// Importamos nuestro servicio de fotos
import { PhotoService } from '../../../core/services/photo';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.scss'],
  standalone: false
})
export class TransactionFormComponent implements OnChanges {

  transactionForm: FormGroup;
  // Variable para guardar la foto en memoria mientras llenamos el formulario
  fotoTemporal: string | undefined = undefined; 

  @Input() transaccionToEdit: Transaccion | null = null;
  @Output() onSave = new EventEmitter<Transaccion>();

  constructor(private fb: FormBuilder, private photoService: PhotoService) {
    this.transactionForm = this.fb.group({
      tipo: ['gasto', Validators.required],
      categoria: ['', Validators.required],
      monto: ['', [Validators.required, Validators.min(1)]],
      descripcion: ['']
    });
  }

  ngOnChanges() {
    if (this.transaccionToEdit) {
      this.transactionForm.patchValue({
        ...this.transaccionToEdit,
        // aseguramos que el monto se parchee como número
        monto: Number(this.transaccionToEdit.monto)
      });
      // Si estamos editando y ya tenía foto, la mostramos
      this.fotoTemporal = this.transaccionToEdit.foto; 
    } else {
      this.transactionForm.reset({ tipo: 'gasto' });
      this.fotoTemporal = undefined; 
    }
  }

  // Función que llama a la cámara
  async agregarFoto() {
    const fotoBase64 = await this.photoService.tomarFoto();
    if (fotoBase64) {
      this.fotoTemporal = fotoBase64; // Guardamos la foto tomada
    }
  }

  guardar() {
    if (this.transactionForm.invalid) return;

    const formValues = this.transactionForm.value;

    const nuevaTransaccion: Transaccion = {
      // Si es edición, mantenemos el id y la fecha original
      id: this.transaccionToEdit?.id ?? Math.random().toString(),
      fecha: this.transaccionToEdit?.fecha ?? new Date().toISOString(),
      tipo: formValues.tipo,
      categoria: formValues.categoria,
      descripcion: formValues.descripcion,

      // TRUCO: forzamos el monto a número real
      monto: Number(formValues.monto),

      foto: this.fotoTemporal
    };

    this.onSave.emit(nuevaTransaccion);
  }
}