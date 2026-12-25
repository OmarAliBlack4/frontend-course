import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<h2>Page not found</h2><a routerLink="/products">Go to products</a>`,
})
export class NotFound {}
