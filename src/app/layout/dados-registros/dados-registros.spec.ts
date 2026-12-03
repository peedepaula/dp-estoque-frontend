import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DadosRegistros } from './dados-registros';

describe('DadosRegistros', () => {
  let component: DadosRegistros;
  let fixture: ComponentFixture<DadosRegistros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DadosRegistros],
    }).compileComponents();

    fixture = TestBed.createComponent(DadosRegistros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
