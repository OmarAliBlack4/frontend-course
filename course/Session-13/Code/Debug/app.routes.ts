// Replace app.routes.ts with this file and fix the 3 routing bugs.
import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  { path: '**', component: NotFound },
  { path: '', redirectTo: 'product', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/:productId', component: ProductDetails },
];
