import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { errorMessage } from '../api-error';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit {
  private readonly service = inject(ProductService);
  private readonly router = inject(Router);

  // present only on the edit route
  id = input<string>();

  categories = ['Food', 'Drinks', 'Cleaning'];
  error = signal('');
  saving = signal(false);

  form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    price: [1, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
  });

  ngOnInit() {
    if (this.id()) {
      this.service.getById(Number(this.id())).subscribe({
        next: (product) => this.form.patchValue(product),
        error: () => this.error.set('Product not found'),
      });
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saving.set(true);

    const request = this.id()
      ? this.service.update({ ...value, id: Number(this.id()) })
      : this.service.add(value);

    request.subscribe({
      next: () => this.router.navigate(['/products']),
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        this.error.set(errorMessage(error));
      },
    });
  }
}
