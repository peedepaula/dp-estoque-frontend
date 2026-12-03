import { Component, EventEmitter, Output } from '@angular/core';
import { FotoAberta } from '../foto-aberta/foto-aberta';

@Component({
  selector: 'app-produto',
  imports: [FotoAberta],
  templateUrl: './produto.html',
  styleUrl: './produto.scss',
})
export class Produto {
  @Output() fecharProduto = new EventEmitter<void>();

  mostrarFoto: boolean = false;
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

}
