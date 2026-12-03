import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeloCard } from './modelo-card';

describe('ModeloCard', () => {
  let component: ModeloCard;
  let fixture: ComponentFixture<ModeloCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModeloCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ModeloCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
