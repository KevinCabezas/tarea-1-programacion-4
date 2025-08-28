import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full'
  },
  {
    path: 'bienvenida',
    loadComponent: () => import('./pages/bienvenida/bienvenida').then((a) => a.Bienvenida),
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro').then((a) => a.Registro),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((a) => a.Login),
  },
  {
    path: 'sobre-mi',
    loadComponent: () => import('./pages/sobre-mi/sobre-mi').then((a) => a.SobreMi),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/error/error').then((a) => a.Error),
  }

];
