import { Component, EventEmitter, Output } from '@angular/core';
import { FotoAberta } from '../foto-aberta/foto-aberta';
import { Confirmacao } from '../confirmacao/confirmacao';
import { EditarCadastrarProduto } from '../editar-cadastrar-produto/editar-cadastrar-produto';

@Component({
  selector: 'app-produto',
  imports: [FotoAberta, Confirmacao, EditarCadastrarProduto],
  templateUrl: './produto.html',
  styleUrl: './produto.scss',
})
export class Produto {
  @Output() fecharProduto = new EventEmitter<void>();

  mostrarFoto: boolean = false;
  
  mostrarConfirmacao: boolean = false;
  mostrarEditarProduto: boolean = false;

  fotoParaAbrir: any;

  mostrarFotoPrincipal(foto: any){
    this.fotoParaAbrir = foto;
    this.mostrarFoto = true;
  }

  fecharFoto(){
    this.fotoParaAbrir = null;
    this.mostrarFoto = false;
  }
  
  fecharProdutoComponente(){
    this.fecharProduto.emit();
  }

  mostrarApagarProduto(){
    this.mostrarConfirmacao = true;
  }

  fecharPopupConfirmacao(){
    this.mostrarConfirmacao = false;
  }

  mostrarEditarProdutoFuncao(){
    this.mostrarEditarProduto = true;
  }

  fecharEditarProdutoFuncao(){
    this.mostrarEditarProduto = false;
  }
}
