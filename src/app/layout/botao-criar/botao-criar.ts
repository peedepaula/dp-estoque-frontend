import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-botao-criar',
  imports: [],
  templateUrl: './botao-criar.html',
  styleUrl: './botao-criar.scss',
})
export class BotaoCriar {
  @Input() fraseBotao: any;

}
