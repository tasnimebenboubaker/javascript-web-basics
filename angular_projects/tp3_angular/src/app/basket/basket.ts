import { Component, Input } from '@angular/core';
import { Product } from '../product/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-basket',
  imports: [CommonModule],
  templateUrl: './basket.html',
  styleUrl: './basket.scss'
})
export class Basket {
@Input() produitsPanier: string[] = [];
}
