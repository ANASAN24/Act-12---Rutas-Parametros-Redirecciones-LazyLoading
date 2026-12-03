import { Routes } from '@angular/router';

import { Aula } from './aula';
import { Materiales } from './materiales/materiales';
import { DetalleMaterial } from './detalle-material/detalle-material';

export const AULA_ROUTES: Routes = [
  {
    path: '',
    component: Aula,
    children: [
      {
        path: '',
        redirectTo: 'materiales',
        pathMatch: 'full'
      },
      {
        path: 'materiales',
        component: Materiales
      },
      {
        path: 'materiales/:id',
        component: DetalleMaterial
      },
      {
        path: 'avisos',
        loadComponent: () =>
          import('./avisos/avisos')
            .then(m => m.Avisos)
      }
    ]
  }
];