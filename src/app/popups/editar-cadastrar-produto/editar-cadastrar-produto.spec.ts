import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarCadastrarProduto } from './editar-cadastrar-produto';

describe('EditarCadastrarProduto', () => {
  let component: EditarCadastrarProduto;
  let fixture: ComponentFixture<EditarCadastrarProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarCadastrarProduto],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarCadastrarProduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
