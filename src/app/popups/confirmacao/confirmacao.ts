import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-confirmacao',
  imports: [],
  templateUrl: './confirmacao.html',
  styleUrl: './confirmacao.scss',
})
export class Confirmacao {
  tipoConfirmacao: string = 'apagar';
  tituloConfirmacao: string = 'Apagar Produto';

  tituloDadoConfirmacao: string = 'Você realmente deseja apagar este Produto?';
  descricaoDadoConfirmacao: string = 'Ao apagar não terá como recuperá-lo.';

  @Output() fecharPopup = new EventEmitter<void>();

  fecharPopupFuncao(){
    this.fecharPopup.emit();
  }
}
