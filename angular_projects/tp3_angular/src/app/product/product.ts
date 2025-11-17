import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product {
imageUrl='assets/fleur-de-lys-rose.jpg';

onClick() {
  alert("Produit ajouté au panier");
}
enStock=true;
 toggleStock() {
    this.enStock = !this.enStock;
  }
 //  Déclaration d’un événement personnalisé
nom:string='Produit X'
  @Output() ajoutPanier = new EventEmitter<string>();
  
  onAdd() {
    // Émission de l’événement avec une donnée (ex : nom du produit)
    this.ajoutPanier.emit(this.nomProduit);
  }

    @Input() nomProduit!: string;
  
   prix: number =150.483;
}

