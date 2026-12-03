import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-foto-aberta',
  imports: [],
  templateUrl: './foto-aberta.html',
  styleUrl: './foto-aberta.scss',
})
export class FotoAberta {
  @Input() fotoRecebida: any;
  @Output() fecharFoto = new EventEmitter<void>();

  fecharFotoFuncao(){
    this.fecharFoto.emit();
  }
}
