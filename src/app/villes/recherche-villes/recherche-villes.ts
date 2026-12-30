import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Favoris } from '../../favoris/favoris';
import { MeteoApi } from '../meteo-api';

@Component({
  selector: 'app-recherche-villes',
  imports: [RouterLink],
  templateUrl: './recherche-villes.html',
  styleUrl: './recherche-villes.css',
})
export class RechercheVilles {
  private readonly api = inject(MeteoApi);
  private readonly router = inject(Router);
  protected readonly favoris = inject(Favoris);

  // vient de l'adresse : /?q=Douala
  readonly q = input<string>();
  protected readonly terme = linkedSignal(() => this.q() ?? '');
  protected readonly resultats = this.api.rechercher(() => this.q() ?? '');

  // revient à "Tous" à chaque nouvelle recherche
  protected readonly pays = linkedSignal({ source: this.q, computation: () => '' });
  protected readonly villes = computed(() =>
    this.resultats.hasValue() ? (this.resultats.value().results ?? []) : [],
  );
  protected readonly listePays = computed(() => [
    ...new Set(this.villes().map((v) => v.country ?? 'Autre')),
  ]);
  protected readonly villesFiltrees = computed(() =>
    this.villes().filter((v) => !this.pays() || (v.country ?? 'Autre') === this.pays()),
  );

  protected chercher(valeur: string): void {
    this.router.navigate([], { queryParams: { q: valeur.trim() || null } });
  }
}
