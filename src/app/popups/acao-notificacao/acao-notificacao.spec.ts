import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcaoNotificacao } from './acao-notificacao';

describe('AcaoNotificacao', () => {
  let component: AcaoNotificacao;
  let fixture: ComponentFixture<AcaoNotificacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcaoNotificacao],
    }).compileComponents();

    fixture = TestBed.createComponent(AcaoNotificacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
