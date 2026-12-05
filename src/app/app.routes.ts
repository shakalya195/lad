import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home').then(m => m.Home) },
  { path: 'about', loadComponent: () => import('./pages/about').then(m => m.About) },
  { path: 'programs', loadComponent: () => import('./pages/programs').then(m => m.Programs) },
  { path: 'contact', loadComponent: () => import('./pages/contact').then(m => m.Contact) },
  { path: '**', redirectTo: '' },
];
