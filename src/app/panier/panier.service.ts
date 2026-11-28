import { computed, Injectable, signal } from '@angular/core';
import { Produit } from '../produit';

export interface PanierLigne {
  produit: Produit;
  quantite: number;
}

@Injectable({ providedIn: 'root' })
export class PanierService {
  readonly lignes = signal<PanierLigne[]>([]);

  readonly sommeProduits = computed(() =>
    this.lignes().reduce((somme, ligne) => somme + ligne.quantite, 0),
  );

  readonly sommePrix = computed(() =>
    this.lignes().reduce(
      (somme, ligne) => somme + ligne.produit.price * ligne.quantite,
      0,
    ),
  );

  ajouter(produit: Produit): void {
    this.lignes.update(lignes => {
      const ligneExistante = lignes.find(ligne => ligne.produit.id === produit.id);

      if (ligneExistante) {
        return lignes.map(ligne =>
          ligne.produit.id === produit.id
            ? { ...ligne, quantite: ligne.quantite + 1 }
            : ligne,
        );
      }

      return [...lignes, { produit, quantite: 1 }];
    });
  }
}
