import {HttpClient} from '@angular/common/http'
import {inject, Injectable} from '@angular/core'
import { Observable } from 'rxjs'
import {Filme} from './filme'

@Injectable({
    providedIn: 'root'
})
export class FilmesService {
    private http = inject(HttpClient)
    private APIURL = 'http://www.omdbapi.com'

    obterFilme(titulo: string): Observable<Filme> {
        return this.http.get<Filme>(`${this.APIURL}/?t=${titulo}&apikey=15dc2ff8`)
    }


    obterListaDeFilmes(titulo: string): Observable<Filme>{
        return this.http.get<Filme>(`${this.APIURL}/?s=${titulo}&apikey=15dc2ff8`)
    }
}