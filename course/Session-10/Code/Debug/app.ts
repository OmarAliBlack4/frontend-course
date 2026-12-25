// Replace src/app/app.ts with this file and fix the 3 errors.
import { Component } from '@angular/core';
import { Header } from './header/header';
import { ProductList } from './product-list/product';

@Component({
  selector: 'app-root',
  imports: [Header],
  templateUrl: './app.htm',
})
export class App {}
