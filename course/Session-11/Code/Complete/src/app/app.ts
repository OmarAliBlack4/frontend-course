import { Component } from '@angular/core';
import { Header } from './header/header';
import { ProductList } from './product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [Header, ProductList],
  templateUrl: './app.html',
})
export class App {}
