import { Component,inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute, Router  } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Api } from '../../coeur/api';
import { GareApercus } from '../../modeles/gare_apercus.modele';


@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-recherche',
  styleUrl: './recherche.scss',
  templateUrl: './recherche.html',
})
export class Recherche {
  private api =inject(Api);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  texte = '';
  resultats = signal<GareApercus[]>([]);
  chargement = signal(false);
  echec = signal('');

  constructor () {
    this.route.queryParamMap.subscribe(params => {
      const recherche = params.get('recherche') ??'';
      this.texte = recherche;
      if (recherche.trim().length >= 2) {
        this.lancer(recherche.trim());
    }else{
      this.resultats.set([]);
    }
    });
  }

  valider() {

    const recherche = this.texte.trim();

    if (recherche.length < 2) {
      return;
    }
    
    this.router.navigate(['/recherche'], {queryParams: {recherche: this.texte}});
  }

  lancer(recherche: string){
    this.chargement.set(true);
    this.echec.set('');
    this.api.rechercher(recherche).subscribe({
      next: (data) => {this.resultats.set(data); this.chargement.set(false);},
      error: (erreur) => {
        console.log("Erreur API :", erreur);
        this.echec.set("Echec de la connexion à l'API"); this.chargement.set(false);},
    });
  }
}
