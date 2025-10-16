import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDeFilmes } from './lista-de-filmes';

describe('ListaDeFilmes', () => {
  let component: ListaDeFilmes;
  let fixture: ComponentFixture<ListaDeFilmes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaDeFilmes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaDeFilmes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
