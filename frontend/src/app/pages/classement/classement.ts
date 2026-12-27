import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../coeur/api';
import { Classement as ClassementModele } from '../../modeles/classement.modele';
import { Territoires } from '../../modeles/territoires.modele';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-classement',
  styleUrl: './classement.scss',
  templateUrl: './classement.html',
})
export class Classement {
  private api= inject(Api);
  
  annees= signal<number[]>([]);
  annee= signal<number>(2024);
  region= signal<string>('');
  departement= signal<string>('');
  segment= signal<string>('');

  page= signal<number>(1);

  donnees= signal<ClassementModele | null>(null);
  territoires= signal<Territoires | null>(null);

  constructor(){
    this.api.getAnnees().subscribe(donnees => {
      this.annees.set(donnees.reverse());

      if (donnees.length > 0) {
        this.annee.set(donnees[0]);
      }

      this.charger();
    });

    this.api.getTerritoires().subscribe(donnees =>{
      this.territoires.set(donnees);

    });
  }

  charger(){
    const filtres: any= {
      annee: this.annee(),
      page: this.page()
    };

    if (this.region() !==''){
      filtres.region= this.region();
    }
    if (this.departement() !==''){
      filtres.departement= this.departement();
    }
    if (this.segment() !==''){
      filtres.segment= this.segment();
    }

    this.api.getClassement(filtres).subscribe(donnees => {
      this.donnees.set(donnees);
    });
  }
  changerFiltre(){
    this.page.set(1);
    this.charger();
  }
  pageSuivante(){
    if (this.donnees() && this.page() < Math.ceil(this.donnees()!.total / this.donnees()!.limite)) {
      this.page.update(p => p +1);
      this.charger();
    }
  }
  pagePrecedente(){
    if (this.page() > 1) {
      this.page.update(p => p -1);
      this.charger();
    }
  }

  nbPage(){
    const d = this.donnees();
    return d ? Math.ceil(d.total / d.limite) : 1;
  }

  formater(nombre: number) {
    return nombre.toLocaleString('fr-FR');
  }
}
