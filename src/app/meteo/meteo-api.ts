import { httpResource } from '@angular/common/http';
import { Service, Signal } from '@angular/core';
import { URL_PREVISIONS, URL_RECHERCHE } from '../api';
import { Meteo, ReponsePrevisions, ReponseRecherche, Ville } from './meteo';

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

  chargerPrevisions(ville: Signal<Ville | undefined>) {
    return httpResource<Meteo>(
      () => {
        const v = ville();
        if (!v) {
          return undefined;
        }
        return {
          url: URL_PREVISIONS,
          params: {
            latitude: v.latitude,
            longitude: v.longitude,
            current: 'temperature_2m,relative_humidity_2m,wind_speed_10m',
            hourly: 'temperature_2m',
            daily: 'temperature_2m_max,temperature_2m_min',
            timezone: 'auto',
          },
        };
      },
      { parse: (brut) => this.transformer(brut as ReponsePrevisions) },
    );
  }

  private transformer(r: ReponsePrevisions): Meteo {
    const maintenant = r.current.time.slice(0, 13) + ':00';
    return {
      temperature: r.current.temperature_2m,
      humidite: r.current.relative_humidity_2m,
      vent: r.current.wind_speed_10m,
      heures: r.hourly.time
        .map((heure, i) => ({ heure, temperature: r.hourly.temperature_2m[i] }))
        .filter((p) => p.heure >= maintenant)
        .slice(0, 24), // les 24 prochaines heures
      jours: r.daily.time.map((date, i) => ({
        date,
        min: r.daily.temperature_2m_min[i],
        max: r.daily.temperature_2m_max[i],
      })),
    };
  }
}