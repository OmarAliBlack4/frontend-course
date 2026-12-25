import { Component } from '@angular/core';
import { PRODUCTS } from '../products.data';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
})
export class ProductList {
  products = PRODUCTS;
}
