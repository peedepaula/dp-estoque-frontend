import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeloRegistro } from './modelo-registro';

describe('ModeloRegistro', () => {
  let component: ModeloRegistro;
  let fixture: ComponentFixture<ModeloRegistro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeloRegistro],
    }).compileComponents();

    fixture = TestBed.createComponent(ModeloRegistro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
