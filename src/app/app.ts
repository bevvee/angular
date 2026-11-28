import { Component, signal } from '@angular/core';
import { Catalogue } from './catalogue/catalogue';
import { Panier } from './panier/panier';

@Component({
  selector: 'app-root',
  imports: [Catalogue, Panier],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('AngularClass');
}
