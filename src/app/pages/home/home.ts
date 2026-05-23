import { Component, inject, signal } from '@angular/core';
import { Busca } from '../../componets/busca/busca';
import { ProcurarJogador } from '../../services/procurar-jogador';

@Component({
  selector: 'app-home',
  imports: [Busca],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private procurarJogador = inject(ProcurarJogador);
  jogador = signal<any>(null);

  buscarJogador(nome: string) {
    if (!nome.trim()) return;
    this.procurarJogador.procurar(nome).subscribe((res: any) => {
      this.jogador.set(res.player || []);
    });
  }
}
