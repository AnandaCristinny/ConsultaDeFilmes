import { Component } from '@angular/core';
import { Filme } from '../model/filme';
import { FilmesService } from '../model/filmeservice';


@Component({
  selector: 'app-buscar-filme',
  imports: [],
  templateUrl: './buscar-filme.html',
  styleUrl: './buscar-filme.css'
})
export class BuscarFilme {
    filme: Filme | undefined = undefined
    movie: string = ""

    constructor(private film: FilmesService){}

    buscar(movi: string): void{
      this.movie = movi
      this.film.obterFilme(this.movie).subscribe(res => {
        this.filme = res
      })
    }
}
