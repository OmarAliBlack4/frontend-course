import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Product } from '../product';
import { AuthService } from '../auth.service';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private readonly service = inject(ProductService);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  // the :id part of the URL
  id = input.required<string>();

  product = signal<Product | undefined>(undefined);
  message = signal('Loading...');

  ngOnInit() {
    this.service.getById(Number(this.id())).subscribe({
      next: (product) => this.product.set(product),
      error: () => this.message.set('Product not found'),
    });
  }

  remove(id: number) {
    if (confirm('Delete this product?')) {
      this.service.remove(id).subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => this.message.set('Delete failed'),
      });
    }
  }
}
