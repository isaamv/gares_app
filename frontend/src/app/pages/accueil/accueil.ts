import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../coeur/api';
import { Dashbord as DashbordModele } from '../../modeles/dashbord.modele';


@Component({
  imports: [RouterLink],
  selector: 'app-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {
  private api= inject(Api);
  private router= inject(Router);

  donnees= signal<DashbordModele |null>(null);

  constructor(){
    this.api.getDashbord(2024).subscribe(d => this.donnees.set(d));
  }
    rechercher(texte: string){
      if(texte.trim().length < 2){
        return;
      }

      this.router.navigate(['/recherche'], {queryParams: {recherche: texte }});
    }

    top5(){ 
      const d= this.donnees();
      return d ? d.top10.slice(0,5) : [];
    }

    formater(nombre: number){
    return nombre.toLocaleString('fr-FR');
    }
}
