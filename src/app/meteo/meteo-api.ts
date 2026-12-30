import { httpResource } from '@angular/common/http';
import { Service, Signal } from '@angular/core';
import { URL_RECHERCHE } from '../api';
import { ReponseRecherche } from './meteo';

@Service()
export class MeteoApi {
  rechercherVilles(nom: Signal<string>) {
    return httpResource<ReponseRecherche>(() => {
      const texte = nom().trim();
      if (texte.length < 2) {
        return undefined; // pas de requête
      }
      return {
        url: URL_RECHERCHE,
        params: { name: texte, count: 8, language: 'fr' },
      };
    });
  }
}