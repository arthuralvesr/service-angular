import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-busca',
  imports: [ FormsModule ],
  templateUrl: './busca.html',
  styleUrl: './busca.css',
})
export class Busca {
  nomeJogador = '';

  @Output() pesquisar = new EventEmitter<string>();

  buscar() {
    this.pesquisar.emit(this.nomeJogador);
  }
}
