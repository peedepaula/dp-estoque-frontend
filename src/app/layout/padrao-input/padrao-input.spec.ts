import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PadraoInput } from './padrao-input';

describe('PadraoInput', () => {
  let component: PadraoInput;
  let fixture: ComponentFixture<PadraoInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PadraoInput],
    }).compileComponents();

    fixture = TestBed.createComponent(PadraoInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
