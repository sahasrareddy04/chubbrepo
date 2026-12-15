import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root', // Makes this single instance available everywhere in the app
})
export class ProductService {
  // 1. Reactive state for the search bar
  searchQuery = signal<string>('');

  // 2. Hardcoded mock catalog (acting as our fake database)
  private products: Product[] = [
    {
      id: 1,
      title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
      price: 29990,
      category: 'Electronics',
      description: 'Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.',
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Apple MacBook Air M2 Laptop (13.6-inch, 8GB RAM, 256GB SSD)',
      price: 89900,
      category: 'Electronics',
      description: 'Strikingly thin design with the next-generation M2 chip and Liquid Retina display.',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80',
      rating: 4.9
    },
    {
      id: 3,
      title: 'Minimalist Analog Leather Watch for Men & Women',
      price: 2499,
      category: 'Fashion',
      description: 'Classic stainless steel case with genuine tan leather strap and water resistance.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
      rating: 4.4
    },
    {
      id: 4,
      title: 'Ergonomic Mesh Office Chair with Lumbar Support',
      price: 11499,
      category: 'Home & Office',
      description: 'Breathable high-back mesh design with adjustable armrests and tilt lock for long work sessions.',
      image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80',
      rating: 4.5
    },
    {
      id: 5,
      title: 'Mechanical Gaming Keyboard RGB Backlit (Blue Switches)',
      price: 3899,
      category: 'Electronics',
      description: 'Tactile mechanical switches with customizable RGB lighting and durable aluminum frame.',
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
      rating: 4.6
    },
    {
      id: 6,
      title: 'Insulated Stainless Steel Water Bottle (1 Litre)',
      price: 899,
      category: 'Home & Kitchen',
      description: 'Double-wall vacuum insulated flask keeps drinks cold for 24 hours or hot for 12 hours.',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80',
      rating: 4.7
    },
    {
      id: 7,
      title: 'Running & Training Lightweight Sneakers',
      price: 3299,
      category: 'Fashion',
      description: 'Cushioned EVA midsole with breathable knit upper for daily runs and gym workouts.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
      rating: 4.3
    },
    {
      id: 8,
      title: 'Atomic Habits by James Clear (Paperback)',
      price: 499,
      category: 'Books',
      description: 'An easy and proven way to build good habits and break bad ones.',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80',
      rating: 4.9
    }
  ];

  // Method to return all products
  getProducts(): Product[] {
    return this.products;
  }

  // Method to update the search query from anywhere (like the Navbar)
  updateSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }
}