import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeloProduto } from './modelo-produto';

describe('ModeloProduto', () => {
  let component: ModeloProduto;
  let fixture: ComponentFixture<ModeloProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeloProduto],
    }).compileComponents();

    fixture = TestBed.createComponent(ModeloProduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
