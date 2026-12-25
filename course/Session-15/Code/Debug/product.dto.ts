// Replace product.dto.ts with this file and fix the 2 mapping bugs.
import { Product } from './product';

// the names the API uses
export interface ProductDto {
  id: number;
  name: string;
  unitPrice: number;
  unitsInStock: number;
  categoryName: string;
}

export function fromDto(dto: ProductDto): Product {
  return {
    id: dto.id,
    name: dto.name,
    price: dto.price,
    stock: dto.stock,
    category: dto.categoryName,
  };
}

export function toDto(product: Omit<Product, 'id'>): Omit<ProductDto, 'id'> {
  return {
    name: product.name,
    unitPrice: product.price,
    unitsInStock: product.stock,
    categoryName: product.category,
  };
}
