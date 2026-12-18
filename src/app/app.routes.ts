
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/landing').then(m => m.LandingPage)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.RegisterPage)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.LoginPage)
  },
  {
    path: 'account',
    loadComponent: () =>
      import('./pages/account/account').then(m => m.AccountPage)
  },

  {
    path: '**',
    redirectTo: ''
  }

];
