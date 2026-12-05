import { Component } from '@angular/core';

@Component({
  selector: 'app-acao-notificacao',
  imports: [],
  templateUrl: './acao-notificacao.html',
  styleUrl: './acao-notificacao.scss',
})
export class AcaoNotificacao {
  tipoAcao: string = 'acerto';
  tituloAcao: string = 'Salvo com sucesso!';
  subtituloAcao: string = 'Usuário foi registrado com sucesso.';
}
