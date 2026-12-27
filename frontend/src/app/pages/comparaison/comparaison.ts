import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData } from 'chart.js';
import { Comparaison as ComparaisonModele } from '../../modeles/comparaison.modele';        
import { Api } from '../../coeur/api';
import { GareApercus } from '../../modeles/gare_apercus.modele';

@Component({
  imports: [BaseChartDirective],
  selector: 'app-comparaison',
  styleUrl: './comparaison.scss',
  templateUrl: './comparaison.html',
})
export class Comparaison {
  private api = inject(Api);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ids: number[] = [];
  resultats = signal<ComparaisonModele[]>([]);
  suggestions = signal<GareApercus[]>([]);
  message = signal('');
  graphique = signal<ChartData<'line'>>({labels: [], datasets: []});

  constructor(){
    this.route.queryParamMap.subscribe(params => {
       const texte= params.get('ids')?? '';
       this.ids = texte === '' ? [] : texte.split(',').map(Number);       
       this.charger();
    });
  }
  
  chercher(texte: string){
    if(texte.length<2) {
      return;
    }
    this.api.rechercher(texte).subscribe(donnees => {
      this.suggestions.set(donnees);
    });
  }

  ajouter(gare: GareApercus) {
    if (this.ids.length >= 5) {
      this.message.set('Il faut maximum 5 gares.');
      return;
    }
    this.ids.push(gare.id);
    this.suggestions.set([]);
    this.charger();
  }

  retirer(id: number){
    this.ids = this.ids.filter(i => i!==id);
    this.charger();
  }

  charger(){
    if(this.ids.length< 2) {
      this.resultats.set([]);
      this.graphique.set({labels: [], datasets: []});
      this.message.set('Choisissez au moins 2 gares pour comparer.');
      return;
    }
    this.message.set('');

    this.api.getComparaison(this.ids).subscribe(donnees => {
      this.resultats.set(donnees);

      this.graphique.set({
        labels: donnees[0].serie.map(ligne => ligne.annee),
        datasets: donnees.map(r => ({
          label: r.gare.nom,
          data: r.serie.map(ligne => ligne.voyageurs),
        })),
      });
    });
  }
  formater(nombre: number | undefined) {
    return nombre === undefined ? '–' : nombre.toLocaleString('fr-FR');
  }
}
