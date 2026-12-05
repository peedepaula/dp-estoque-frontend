import { Component, EventEmitter, Output } from '@angular/core';
import { Confirmacao } from '../confirmacao/confirmacao';

@Component({
  selector: 'app-registro',
  imports: [Confirmacao],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class Registro {
  @Output() fecharPopup = new EventEmitter<void>();
  @Output() mostrarPopupRegistro = new EventEmitter<void>();

  fecharPopupFuncao(){
    this.fecharPopup.emit();
  }

  mostrarConfirmacao: boolean = false;

  mostrarApagarRegistro(){
    this.mostrarConfirmacao = true;
  }

  mostrarPopupRegistroFuncao(){
    this.mostrarPopupRegistro.emit();
  }

  fecharPopupConfirmacao(){
    this.mostrarConfirmacao = false;
  }
}
