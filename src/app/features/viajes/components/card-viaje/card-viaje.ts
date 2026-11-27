import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Viaje } from '../../../../core/models/viaje';

@Component({
  selector: 'app-card-viaje',
  imports: [CurrencyPipe], //Transforms a number to a currency string
  templateUrl: './card-viaje.html',
})
export class CardViaje {
  @Input({ required: true }) viaje!: Viaje;
}