import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-editar-cadastrar-registro',
  imports: [],
  templateUrl: './editar-cadastrar-registro.html',
  styleUrl: './editar-cadastrar-registro.scss',
})
export class EditarCadastrarRegistro {
  @Output() fecharPopup = new EventEmitter<void>();
  tipoRegistro: string = 'venda';

  fecharPopupFuncao(){
    this.fecharPopup.emit();
  }

  editandoRegistro: boolean = false;

}
