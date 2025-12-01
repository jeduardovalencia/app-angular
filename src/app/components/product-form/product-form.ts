import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductForm {
  productName: string = '';
  productPrice: number = 0;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct(): void {
    if (!this.productName.trim() || this.productPrice <= 0) {
      alert('Por favor completa todos los campos correctamente');
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: this.productName.trim(),
      price: this.productPrice
    };

    this.productCreated.emit(newProduct);
    this.productName = '';
    this.productPrice = 0;
  }
}