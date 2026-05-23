import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProcurarJogador {

  http = inject(HttpClient);

  private apiUrl = 'https://www.thesportsdb.com/api/v1/json/3';

  procurar(nome: string) {

    return this.http.get(
      `${this.apiUrl}/searchplayers.php?p=${nome}`
    );

  }
}
