import { Component, computed, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  cartItems = this.cartService.cartItems;
  getQuantity(productId: number): number {
  return this.cartItems().find((entry) => entry.product.id === productId)?.quantity ?? 0;
}

onAddToCart(product: Product): void {
  this.cartService.addToCart(product);
}

increaseQty(productId: number): void {
  this.cartService.updateQuantity(productId, 1);
}

decreaseQty(productId: number): void {
  this.cartService.updateQuantity(productId, -1);
}
  private allProducts: Product[] = this.productService.getProducts();
  searchQuery = this.productService.searchQuery;
  selectedCategory = signal<string>('All');


  categories: string[] = [
    'All',
    'Electronics',
    'Fashion',
    'Home & Office',
    'Home & Kitchen',
    'Books'
  ];

  // Automatically updates whenever searchQuery() or selectedCategory() changes
  filteredProducts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.allProducts.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesQuery =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  clearSearch(): void {
    this.productService.updateSearchQuery('');
    this.selectedCategory.set('All');
  }

  
}