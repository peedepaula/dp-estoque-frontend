import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-editar-cadastrar-produto',
  imports: [],
  templateUrl: './editar-cadastrar-produto.html',
  styleUrl: './editar-cadastrar-produto.scss',
})
export class EditarCadastrarProduto {
  @Output() fecharPopup = new EventEmitter<void>();

  editandoProduto: boolean = false;

  fecharPopupFuncao(){
    this.fecharPopup.emit();
  }
}
