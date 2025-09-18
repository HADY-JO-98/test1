import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product';

@Pipe({
  name: 'filterCategory',
  standalone: true
})
export class FilterCategoryPipe implements PipeTransform {
  transform(products: Product[], category: string): Product[] {
    if (!category) return products;
    return products.filter(p => p.category === category);
  }

}
