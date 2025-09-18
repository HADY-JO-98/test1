import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';
import { Child } from '../child/child';
import { FilterCategoryPipe } from '../pipes/filter-category.pipe';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard, Child, FilterCategoryPipe],
  templateUrl: `parent.html`
})
export class ParentComponent {
  selectedCategory = '';
  categories = ['Laptop', 'phone', 'headphone', 'Shirt'];
  products = [
    { id: 1, name: 'Laptop', price: 500, quantity: 10, category: 'Laptop', image: 'https://r2media.horizondm.com/catalog/product/cache/eb4305db09fb6492bb059b8131f647e3/_/-/_-_2025-04-12t153018.659.jpg', totalBought: 0 },
    { id: 2, name: 'Phone', price: 300, quantity: 5, category: 'phone', image: 'https://crdms.images.consumerreports.org/f_auto,w_600/prod/products/cr/models/399694-smartphones-apple-iphone-11-10008711.png', totalBought: 0 },
    { id: 3, name: 'Shirt', price: 25, quantity: 20, category: 'Shirt', image: 'https://contents.mediadecathlon.com/p2606947/k$1c9e0ffdefc3e67bdeabc82be7893e93/dry-men-s-running-breathable-t-shirt-neon-coral-pink.jpg', totalBought: 0 },
    { id: 4, name: 'headphone', price: 50, quantity: 20, category: 'headphone', image: 'https://m.media-amazon.com/images/I/41ESAEj0roL._SR290,290_.jpg', totalBought: 0 },
    { id: 5, name: 'air pods', price: 75, quantity: 20, category: 'headphone', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRdNOmgOGIxeaX-1nSBRCyy-fxYCHWoNp4on8cAofraaqaXWqqWPzECTeS0gNV8_CpqsXuD0a1DghbGh1z5lz5amHvDD33nbXnhp3WuFTNgpXIfPm6kNhwZCmPEUUvhWwyrCcpl7A&usqp=CAc   ', totalBought: 0 },
    { id: 6, name: 'Laptop', price: 600, quantity: 20, category: 'Laptop', image: 'https://r2media.horizondm.com/catalog/product/cache/eb4305db09fb6492bb059b8131f647e3/_/-/_-_2025-04-12t095132.709.jpg', totalBought: 0 },
    { id: 7, name: 'Phone', price: 350, quantity: 20, category: 'Phone', image: 'https://crdms.images.consumerreports.org/f_auto,w_600/prod/products/cr/models/399694-smartphones-apple-iphone-11-10008711.png', totalBought: 0 },
  ];
  childMessage = '';
  totalCartPrice = 0;

  onBuy(event: { product: any, qty: number }) {
    const productInStock = this.products.find(p => p.id === event.product.id);
    if (!productInStock) return;

    if (event.qty > productInStock.quantity) {
      this.childMessage = `Error: Not enough ${productInStock.name} in stock.`;
    } else {
      productInStock.quantity -= event.qty;
      productInStock.totalBought += event.qty;

      const purchasePrice = productInStock.price * event.qty;
      this.totalCartPrice += purchasePrice;

      this.childMessage = `Total cart price is now: ${this.totalCartPrice} USD`;
    }
  }
}
