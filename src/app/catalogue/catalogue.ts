import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ProduitCard } from '../produit-card/produit-card';
import { Produit } from '../produit';
import { PanierService } from '../panier/panier.service';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalogue {
  private readonly panier = inject(PanierService);

  products = signal<Produit[]>([
    {
      id: 1,
      name: 'Product 1',
      price: 10.99,
    },
        {
      id: 2,
      name: 'Product 2',
      price: 15.99,
    },
        {
      id: 3,
      name: 'Product 3',
      price: 20.99,
    },
  ]);

  // removeProduct(id: number): void {
  //   this.products.update(products => products.filter(product => product.id !== id));
  // }

  addProductToCart(product: Produit): void {
    this.panier.ajouter(product);
  }
}