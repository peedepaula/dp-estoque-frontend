import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FotoAberta } from './foto-aberta';

describe('FotoAberta', () => {
  let component: FotoAberta;
  let fixture: ComponentFixture<FotoAberta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FotoAberta],
    }).compileComponents();

    fixture = TestBed.createComponent(FotoAberta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
