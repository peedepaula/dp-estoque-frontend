import { Component } from '@angular/core';
import { Nav } from '../../layout/nav/nav';
import { ModeloRegistro } from '../../layout/modelo-registro/modelo-registro';
import { DadosRegistros } from '../../layout/dados-registros/dados-registros';
import { BotaoCriar } from '../../layout/botao-criar/botao-criar';
import { Registro } from '../../popups/registro/registro';
import { EditarCadastrarRegistro } from '../../popups/editar-cadastrar-registro/editar-cadastrar-registro';
import { InputPesquisa } from '../../layout/input-pesquisa/input-pesquisa';

@Component({
  selector: 'app-registros',
  imports: [Nav, ModeloRegistro, DadosRegistros, BotaoCriar, Registro, EditarCadastrarRegistro, InputPesquisa],
  templateUrl: './registros.html',
  styleUrl: './registros.scss',
})
export class Registros {
  mostrarRegistro: boolean = false;
  mostrarEditarCadastrarRegitro: boolean = false;

  mostrarRegistroFuncao(){
    this.mostrarRegistro = true;
  }

  mostrarPopupRegistroFuncao(){
    this.mostrarEditarCadastrarRegitro = true;
  }

  fecharPopup(){
    this.mostrarRegistro = false;
  }

  fecharPopupRegistro(){
    this.mostrarEditarCadastrarRegitro = false;
  }
}
