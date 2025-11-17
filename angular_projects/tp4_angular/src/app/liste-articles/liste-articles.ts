import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-liste-articles',
  imports: [CommonModule],
  templateUrl: './liste-articles.html',
  styleUrl: './liste-articles.css',
})
export class ListeArticles {
products = [
    { name: 'Produit A', stock: 60 },
    { name: 'Produit B', stock: 35 },
    { name: 'Produit C', stock: 15 }
  ];

  getStockColor(stock: number): string {
    if (stock > 50) return 'green';
    if (stock >= 20) return 'orange';
    return 'red';
  }

  updateStock(product: any, change: number) {
    product.stock += change;
  }
}


