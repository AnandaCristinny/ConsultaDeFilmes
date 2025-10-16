import { Routes } from '@angular/router';
import { ListaDeFilmes } from './lista-de-filmes/lista-de-filmes';
import { BuscarFilme } from './buscar-filme/buscar-filme';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';

export const routes: Routes = [
    {path: 'lista-de-filmes', component: ListaDeFilmes},
    {path: 'buscar-filme', component: BuscarFilme},
    {path: '', redirectTo:'/buscar-filme', pathMatch: 'full'},
    {path: '**', component: PaginaNaoEncontrada},
];
