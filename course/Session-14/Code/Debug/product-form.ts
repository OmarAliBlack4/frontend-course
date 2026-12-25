// Replace product-form.ts with this file and fix the 3 bugs.
import { Component, inject, input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-form',
  imports: [],
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit {
  private readonly service = inject(ProductService);
  private readonly router = inject(Router);

  // present only on the edit route
  id = input<string>();

  categories = ['Food', 'Drinks', 'Cleaning'];

  form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    price: [1, [Validators.required]],
    stock: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
  });

  ngOnInit() {
    const product = this.service.products().find((item) => item.id === Number(this.id()));

    if (product) {
      this.form.patchValue(product);
    }
  }

  save() {
    const value = this.form.getRawValue();

    if (this.id()) {
      this.service.update({ ...value, id: Number(this.id()) });
    } else {
      this.service.add(value);
    }

    this.router.navigate(['/products']);
  }
}
