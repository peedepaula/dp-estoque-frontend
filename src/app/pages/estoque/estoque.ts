import { Component } from '@angular/core';
import { Nav } from '../../layout/nav/nav';
import { ModeloProduto } from '../../layout/modelo-produto/modelo-produto';
import { BotaoCriar } from '../../layout/botao-criar/botao-criar';
import { Produto } from '../../popups/produto/produto';
import { AcaoNotificacao } from '../../popups/acao-notificacao/acao-notificacao';

@Component({
  selector: 'app-estoque',
  imports: [Nav, ModeloProduto, BotaoCriar, Produto, AcaoNotificacao],
  templateUrl: './estoque.html',
  styleUrl: './estoque.scss',
})
export class Estoque {
  produtoAberto: boolean = false;

  mostrarProduto(){
    this.produtoAberto = true;
  }

  fecharProduto(){
    this.produtoAberto = false;
  }
}
