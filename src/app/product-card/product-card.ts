import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../models/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
imports:[FormsModule,CommonModule]
})
export class ProductCard {
  @Input() product!: Product;
  @Output() buy = new EventEmitter<{product: Product, qty: number}>();
  requestedQty = 1;
  buyProduct() {
    this.buy.emit({product: this.product, qty: this.requestedQty});
  }
}
