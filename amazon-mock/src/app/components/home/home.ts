import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private productService = inject(ProductService);

  // Grab top 4 products as featured deals
  featuredDeals = this.productService.getProducts().slice(0, 4);
}