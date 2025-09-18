import { Component, Input } from '@angular/core';
import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product';


@Pipe({
  name: 'filterCategory',
  standalone: true
})
export class FilterCategoryPipe implements PipeTransform {
  transform(products: Product[], categoryId: number): Product[] {
    if (!categoryId || categoryId === 0) return products;
    return products.filter(p => p.category === categoryId);
  }
}
@Component({
  selector: 'app-child',
  standalone: true,
  template: `<div [hidden]="!message" class="alert alert-info mt-3">{{message}}</div>`
})
export class Child {
  @Input() message = '';
}

