// Replace product-card.ts with this file and fix the 3 errors.
import { Component, input, output } from '@angular/core';
import { Product } from '../product';

@Component({
  selector: 'app-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input<Product>();
  sold = output<number>();
}
