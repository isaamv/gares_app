import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Classement } from '../modeles/classement.modele';
import { Frequentation } from '../modeles/frequentation.modele';
import { GareApercus } from '../modeles/gare_apercus.modele';
import { Gare } from '../modeles/gare.modele';
import { Annees } from '../modeles/annees.modele';
import { Dashbord } from '../modeles/dashbord.modele';
import { Comparaison } from '../modeles/comparaison.modele';
import { Territoires } from '../modeles/territoires.modele';


@Injectable({providedIn: 'root'})
export class Api {
    private http = inject(HttpClient); //outil qui permet d'appeler une adresse web
    private base = 'http://localhost/gares_app/api/terminaisons/'; //recupère les fichiers .php
    
    rechercher(recherche: string){
        return this.http.get<GareApercus[]>(this.base + 'recherche.php',{params: {recherche: recherche}} );
    }
    getGare(id: number){
        return this.http.get<Gare>(this.base + 'gare.php', {params: {id: id}});
    }
    getEvolution(id: number){
        return this.http.get<Frequentation[]>(this.base + 'evolution.php', {params: {id_gare: id}});
    }
    getClassement(filtres: any){
        return this.http.get<Classement>(this.base + 'classement.php', {params: filtres});
    }
    getTerritoires(){
        return this.http.get<Territoires>(this.base + 'territoires.php');
    }
    getAnnees(){
        return this.http.get<number[]>(this.base + 'annees.php');
    }
    getDashbord(annee: number){
        return this.http.get<Dashbord>(this.base + 'dashbord.php', {params: {annee: annee}});
    }
    getComparaison(ids: number[]){
        return this.http.get<Comparaison[]>(this.base + 'comparaison.php', {params: {ids: ids.join(',')}});
    }
}

