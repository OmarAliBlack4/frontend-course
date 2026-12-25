import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './guards';
import { Login } from './login/login';
import { LowStock } from './low-stock/low-stock';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'products', component: ProductList, canActivate: [authGuard] },
  { path: 'low-stock', component: LowStock, canActivate: [authGuard] },
  { path: 'products/new', component: ProductForm, canActivate: [authGuard, adminGuard] },
  { path: 'products/:id', component: ProductDetails, canActivate: [authGuard] },
  { path: 'products/:id/edit', component: ProductForm, canActivate: [authGuard, adminGuard] },
  { path: '**', component: NotFound },
];
