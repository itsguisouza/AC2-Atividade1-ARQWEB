import { Routes } from '@angular/router';
import { Projetos } from './pages/ProjetosComponent/projetos';

export const routes: Routes = [
    { path: '', redirectTo: 'projetos', pathMatch: 'full' },
    { path: 'projetos', component: Projetos },
  ];
