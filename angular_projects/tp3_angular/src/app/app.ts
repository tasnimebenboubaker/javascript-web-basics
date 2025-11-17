import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Product } from './product/product';
import { User } from './user/user';
import { Basket } from './basket/basket';

@Component({
  selector: 'app-root',
  imports: [Welcome,User,Basket,Product],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  produitsDansPanier: string[] = [];

  ajouterProduit(nomProduit: string) {
    this.produitsDansPanier.push(nomProduit);
  }
}
