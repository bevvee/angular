import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PanierService } from './panier.service';

@Component({
  selector: 'app-panier',
  imports: [CurrencyPipe],
  templateUrl: './panier.html',
  styleUrl: './panier.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Panier {
  readonly panier = inject(PanierService);
}
