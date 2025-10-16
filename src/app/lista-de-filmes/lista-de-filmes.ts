import { Component } from '@angular/core';
import { Filme } from '../model/filme';
import { FilmesService } from '../model/filmeservice';

@Component({
  selector: 'app-lista-de-filmes',
  imports: [],
  templateUrl: './lista-de-filmes.html',
  styleUrl: './lista-de-filmes.css'
})
export class ListaDeFilmes {
    filmes: Filme[] = [];
    lts: string = ''
    
    constructor(private film: FilmesService){}
    
    lista(ltsfilm: string): void{
      this.lts = ltsfilm
      this.film.obterListaDeFilmes(this.lts).subscribe(res => {
        this.filmes = res.Search
    })
  }
}