// Réponses de l'API
export interface Ville {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string; // région
}

export interface ReponseRecherche {
  results?: Ville[]; // absent si aucune ville trouvée
}

export interface ReponsePrevisions {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

// Données transformées pour l'application
export interface PrevisionHeure {
  heure: string;
  temperature: number;
}

export interface PrevisionJour {
  date: string;
  min: number;
  max: number;
}

export interface Meteo {
  temperature: number;
  humidite: number;
  vent: number;
  heures: PrevisionHeure[];
  jours: PrevisionJour[];
}