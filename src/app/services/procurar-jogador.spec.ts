import { TestBed } from '@angular/core/testing';

import { ProcurarJogador } from './procurar-jogador';

describe('ProcurarJogador', () => {
  let service: ProcurarJogador;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProcurarJogador);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
