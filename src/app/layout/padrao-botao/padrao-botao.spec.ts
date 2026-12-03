import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PadraoBotao } from './padrao-botao';

describe('PadraoBotao', () => {
  let component: PadraoBotao;
  let fixture: ComponentFixture<PadraoBotao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PadraoBotao],
    }).compileComponents();

    fixture = TestBed.createComponent(PadraoBotao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
