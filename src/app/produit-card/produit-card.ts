import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Produit } from '../produit';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProduitCard {
  produit = input.required<Produit>();
  completed = output<number>();
  addToCart = output<Produit>();

  addProductToCart(): void {
    this.addToCart.emit(this.produit());
  }
}
