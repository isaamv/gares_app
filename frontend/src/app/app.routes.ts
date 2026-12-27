import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent:/*lazy loading */ () => import('./pages/accueil/accueil').then(recup => recup.Accueil)}, 
    {path: 'classement', loadComponent: () => import('./pages/classement/classement').then(recup => recup.Classement)},
    {path: 'comparaison', loadComponent: () => import('./pages/comparaison/comparaison').then(recup => recup.Comparaison)},
    {path: 'dashbord', loadComponent: () => import('./pages/dashbord/dashbord').then(recup => recup.Dashbord)},
    {path: 'gare/:id', loadComponent: () => import('./pages/gare-detail/gare-detail').then(recup => recup.GareDetail)},
    {path: 'recherche', loadComponent: () => import('./pages/recherche/recherche').then(recup => recup.Recherche)},

];