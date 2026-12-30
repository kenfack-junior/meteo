import { Routes } from '@angular/router';
import { RechercheVilles } from './villes/recherche-villes/recherche-villes';
import { DetailVille } from './villes/detail-ville/detail-ville';
import { Comparateur } from './villes/comparateur/comparateur';
import { PageFavoris } from './favoris/page-favoris/page-favoris';
import { PageIntrouvable } from './shared/page-introuvable/page-introuvable';

export const routes: Routes = [
  { path: '', component: RechercheVilles, title: 'MétéoScope' },
  { path: 'ville/:id', component: DetailVille, title: 'Météo de la ville' },
  { path: 'comparer', component: Comparateur, title: 'Comparer deux villes' },
  { path: 'favoris', component: PageFavoris, title: 'Mes villes' },
  { path: '**', component: PageIntrouvable, title: 'Page introuvable' },
];
