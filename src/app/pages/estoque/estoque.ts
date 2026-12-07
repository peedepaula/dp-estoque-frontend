import { Component } from '@angular/core';
import { Nav } from '../../layout/nav/nav';
import { ModeloProduto } from '../../layout/modelo-produto/modelo-produto';
import { BotaoCriar } from '../../layout/botao-criar/botao-criar';
import { Produto } from '../../popups/produto/produto';
import { AcaoNotificacao } from '../../popups/acao-notificacao/acao-notificacao';
import { EditarCadastrarProduto } from '../../popups/editar-cadastrar-produto/editar-cadastrar-produto';
import { InputPesquisa } from '../../layout/input-pesquisa/input-pesquisa';

@Component({
  selector: 'app-estoque',
  imports: [Nav, ModeloProduto, BotaoCriar, Produto, AcaoNotificacao, EditarCadastrarProduto, InputPesquisa],
  templateUrl: './estoque.html',
  styleUrl: './estoque.scss',
})
export class Estoque {
  produtoAberto: boolean = false;
  mostrarCadastrarProduto: boolean = false;

  mostrarProduto(){
    this.produtoAberto = true;
  }

  fecharProduto(){
    this.produtoAberto = false;
  }

  mostrarCadastrarProdutoFuncao(){
    this.mostrarCadastrarProduto = true;
  }

  fecharCadastrarProdutoFuncao(){
    this.mostrarCadastrarProduto = false;
  }
}
