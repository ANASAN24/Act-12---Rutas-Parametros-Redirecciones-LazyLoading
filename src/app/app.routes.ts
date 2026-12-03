import { Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: Inicio
  },
  {
    path: 'ayuda',
    loadComponent: () =>
      import('./pages/ayuda/ayuda')
        .then(m => m.Ayuda)
  },
  {
    path: 'portal',
    redirectTo: '/aula',
    pathMatch: 'full'
  },
  {
    path: 'antiguo-material/:id',
    redirectTo: '/aula/materiales/:id',
    pathMatch: 'full'
  },
  {
    path: 'aula',
    loadChildren: () =>
      import('./pages/aula/aula.routes')
        .then(m => m.AULA_ROUTES)
  },
  {
    path: '**',
    component: NoEncontrado
  }
];