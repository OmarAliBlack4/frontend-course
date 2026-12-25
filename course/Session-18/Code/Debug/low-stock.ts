// Code review: this file builds, but 2 things do not match the acceptance criteria.
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { errorMessage } from '../api-error';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-low-stock',
  imports: [RouterLink],
  templateUrl: './low-stock.html',
})
export class LowStock implements OnInit {
  private readonly service = inject(ProductService);

  error = signal('');
  products = computed(() =>
    this.service
      .products()
      .filter((product) => product.stock < 2)
      .sort((a, b) => b.stock - a.stock),
  );

  ngOnInit() {
    this.service.load().subscribe({ error: (error: HttpErrorResponse) => this.error.set(errorMessage(error)) });
  }
}
