import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ViajesServices } from '../../../../core/services/viajes';
import { CardViaje } from '../../components/card-viaje/card-viaje';

@Component({
  selector: 'app-viajes-page',
  imports: [AsyncPipe, CardViaje],
  templateUrl: './viajes-page.html',
})
export class ViajesPage {
  private viajesService = inject(ViajesServices);
  viajes$ = this.viajesService.getViajes();
}