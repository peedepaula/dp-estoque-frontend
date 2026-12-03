import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarCadastrarRegistro } from './editar-cadastrar-registro';

describe('EditarCadastrarRegistro', () => {
  let component: EditarCadastrarRegistro;
  let fixture: ComponentFixture<EditarCadastrarRegistro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarCadastrarRegistro],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarCadastrarRegistro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
