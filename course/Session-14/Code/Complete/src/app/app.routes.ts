import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/new', component: ProductForm },
  { path: 'products/:id', component: ProductDetails },
  { path: 'products/:id/edit', component: ProductForm },
  { path: '**', component: NotFound },
];
