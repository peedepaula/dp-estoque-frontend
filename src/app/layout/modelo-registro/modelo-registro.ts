import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-modelo-registro',
  imports: [],
  templateUrl: './modelo-registro.html',
  styleUrl: './modelo-registro.scss',
})
export class ModeloRegistro {
  @Output() mostrarRegistro = new EventEmitter<void>();

  mostrarRegistroFuncao(){
    this.mostrarRegistro.emit();
  }

}
