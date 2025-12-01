import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Product } from './models/product.interface';
import { ProductForm } from './components/product-form/product-form';
import { ProductList } from './components/product-list/product-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterOutlet, 
    ProductForm, 
    ProductList
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App{
  title = 'Mini Catálogo de Productos';
  
  products: Product[] = [];
  maxPrice: number | null = null;
  sortOrder: 'none' | 'asc' | 'desc' = 'none';

  onProductCreated(product: Product): void {
    this.products.push(product);
  }

  onProductDeleted(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  getFilteredProducts(): Product[] {
    if (!this.maxPrice || this.maxPrice <= 0) {
      return this.products;
    }
    return this.products.filter(p => p.price <= this.maxPrice!);
  }

  getSortedProducts(): Product[] {
    const filtered = this.getFilteredProducts();
    
    if (this.sortOrder === 'asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    } else if (this.sortOrder === 'desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    
    return filtered;
  }

  getTotalPrice(): number {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  sortAscending(): void {
    this.sortOrder = 'asc';
  }

  sortDescending(): void {
    this.sortOrder = 'desc';
  }

  clearSort(): void {
    this.sortOrder = 'none';
  }
}