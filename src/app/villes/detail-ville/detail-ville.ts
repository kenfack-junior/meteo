import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Favoris } from '../../favoris/favoris';
import { MeteoApi } from '../meteo-api';

@Component({
  selector: 'app-detail-ville',
  imports: [DatePipe],
  templateUrl: './detail-ville.html',
  styleUrl: './detail-ville.css',
})
export class DetailVille {
  private readonly api = inject(MeteoApi);
  protected readonly favoris = inject(Favoris);

  // le paramètre :id de la route
  readonly id = input.required<string>();
  private readonly numero = computed(() => Number(this.id()) || undefined);

  protected readonly ville = this.api.ville(this.numero);
  protected readonly meteo = this.api.meteo(() =>
    this.ville.hasValue() ? this.ville.value() : undefined,
  );
}
