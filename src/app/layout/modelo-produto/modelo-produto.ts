import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-modelo-produto',
  imports: [],
  templateUrl: './modelo-produto.html',
  styleUrl: './modelo-produto.scss',
})
export class ModeloProduto {
  @Output() mostrarProduto = new EventEmitter<void>();

  mostrarProdutoFuncao(){
    this.mostrarProduto.emit();
  }

}
