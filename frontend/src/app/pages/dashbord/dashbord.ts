import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Dashbord as DashbordModele } from '../../modeles/dashbord.modele';
import { Api } from '../../coeur/api';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData } from 'chart.js';



@Component({
  imports: [BaseChartDirective, FormsModule],
  selector: 'app-dashbord',
  styleUrl: './dashbord.scss',
  templateUrl: './dashbord.html',
})
export class Dashbord {
  private api= inject(Api);

  annees= signal<number[]>([]);
  annee= signal<number>(2024);
  donnees= signal<DashbordModele | null>(null);

  graphEvolution= signal<ChartData<'line'>>({labels: [], datasets: []}); //graphique en lignes
  graphTop10= signal<ChartData<'bar'>>({labels: [], datasets: []}); //graphique en bar
  graphSegments= signal<ChartData<'doughnut'>>({labels: [], datasets: []}); //graphique en rond

constructor(){
  this.api.getAnnees().subscribe(donnees =>{
     this.annees.set(donnees.reverse());
  });
  this.charger();
};

charger(){
  this.api.getDashbord(this.annee()).subscribe(d =>{
    this.donnees.set(d);

    this.graphEvolution.set({
      labels: d.evolution.map(l => l.annee),
      datasets: [{label: 'Voyageurs', data: d.evolution.map(l=> l.voyageurs),
        borderColor: '#248c0f',
        backgroundColor: '#104E64',
      }],
    });

    this.graphTop10.set({
      labels: d.top10.map(g => g.nom),
      datasets: [{label: 'Voyageurs', data: d.top10.map(g=> g.voyageurs),
         backgroundColor: '#104E64'
      }],
    });

    this.graphSegments.set({
      labels: d.segments.map(s => s.libelle),
      datasets: [{data: d.segments.map(s => s.voyageurs),
        backgroundColor: [
      '#4998a6',
      '#2A788E',
      '#0035a0'],
      }],
    });
  });
}

formater(nombre: number | undefined) {
    return nombre === undefined ? '–' : nombre.toLocaleString('fr-FR');
  }
}
