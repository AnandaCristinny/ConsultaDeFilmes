import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarFilme } from './buscar-filme';

describe('BuscarFilme', () => {
  let component: BuscarFilme;
  let fixture: ComponentFixture<BuscarFilme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarFilme]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarFilme);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
