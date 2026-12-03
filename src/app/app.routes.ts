import { Routes } from '@angular/router';
import { Entrar } from './pages/entrar/entrar';
import { Estoque } from './pages/estoque/estoque';
import { Geral } from './pages/geral/geral';
import { Registros } from './pages/registros/registros';

export const routes: Routes = [
    {
        path: "",
        component: Entrar
    },
    {
        path: "geral",
        component: Geral
    },
    {
        path: "estoque",
        component: Estoque
    },
    {
        path: "registros",
        component: Registros
    }
];
