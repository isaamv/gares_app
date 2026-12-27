import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData } from 'chart.js';
import { Gare } from '../../modeles/gare.modele';
import { Frequentation } from '../../modeles/frequentation.modele';
import { Api } from '../../coeur/api';


@Component({
  imports: [BaseChartDirective],
  selector: 'app-gare-detail',
  styleUrl: './gare-detail.scss',
  templateUrl: './gare-detail.html',
})
export class GareDetail {
  private api = inject(Api);
  private route = inject(ActivatedRoute);

  gare = signal<Gare |null>(null);
  evolution = signal<Frequentation[]>([]);
  graphique = signal<ChartData<'line'>>({labels: [], datasets: []});

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getGare(id).subscribe({
      next: (data) =>{
        this.gare.set(data);
      }
    });
    this.api.getEvolution(id).subscribe({
      next: (data) => {
        this.evolution.set(data);

        this.graphique.set({
          labels: data.map(l => l.annee),
          datasets: [
            {
              data: data.map(l => l.voyageurs),
              label: 'Voyageurs'
            }
          ]
        });
      }
    });   
  }
  formater(nombre: number) {
    return nombre.toLocaleString('fr-FR');
  }
}