import { Component } from '@angular/core';
import { Nav } from '../../layout/nav/nav';
import { ModeloRegistro } from '../../layout/modelo-registro/modelo-registro';
import { DadosRegistros } from '../../layout/dados-registros/dados-registros';
import { BotaoCriar } from '../../layout/botao-criar/botao-criar';
import { Registro } from '../../popups/registro/registro';

@Component({
  selector: 'app-registros',
  imports: [Nav, ModeloRegistro, DadosRegistros, BotaoCriar, Registro],
  templateUrl: './registros.html',
  styleUrl: './registros.scss',
})
export class Registros {
  mostrarRegistro: boolean = false;

  mostrarRegistroFuncao(){
    this.mostrarRegistro = true;
  }

  fecharPopup(){
    this.mostrarRegistro = false;
  }
}
