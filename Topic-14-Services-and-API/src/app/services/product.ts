import { Injectable } from '@angular/core';

@Injectable({
  // make that service globally available anywhere in your entire project, not tied to just one component.
  providedIn: 'root',
})
export class Product {
  constructor() {
    console.log('product service');
  }
  getProductData() {
    return [
      { name: 'Samsung-S-23', brand: 'Samsung', price: 60000 },
      { name: 'Iphone-16-Pro-Max', brand: 'Apple', price: 50000 },
      { name: 'Samsung-A-73', brand: 'Samsung', price: 50000 },
    ];
  }
}
