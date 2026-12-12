import { Component } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'Electronics' | 'Accessories' | 'Furniture';
}

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
})
export class ProductList {
  showProducts = true;
  selectedCategory: 'Electronics' | 'Accessories' | 'Furniture' = 'Electronics';

  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, stock: 10, category: 'Electronics' },
    { id: 102, name: 'Smartphone', price: 25000, stock: 3, category: 'Electronics' },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0, category: 'Accessories' },
    { id: 104, name: 'Monitor', price: 12000, stock: 15, category: 'Furniture' },
    { id: 105, name: 'Mouse', price: 800, stock: 2, category: 'Accessories' },
  ];

  toggleProducts(): void {
    this.showProducts = !this.showProducts;
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter((product) => product.id !== id);
  }

  clearAllProducts(): void {
    this.products = [];
  }

  setCategory(category: 'Electronics' | 'Accessories' | 'Furniture'): void {
    this.selectedCategory = category;
  }
}