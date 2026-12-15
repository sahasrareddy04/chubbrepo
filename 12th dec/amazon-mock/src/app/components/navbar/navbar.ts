import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html', // adjust if your file ends in .component.html
  styleUrl: './navbar.css'      // adjust if your file ends in .component.css
})
export class Navbar {
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private router = inject(Router);
  cartCount = this.cartService.totalItems;

  // Expose the signal so the template can read it if needed
  searchQuery = this.productService.searchQuery;

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    this.productService.updateSearchQuery(value);

    // Navigate to /products when user starts searching from another page
    if (value.trim().length > 0 && this.router.url !== '/products') {
      this.router.navigate(['/products']);
    }
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
    this.router.navigate(['/products']);
  }
}