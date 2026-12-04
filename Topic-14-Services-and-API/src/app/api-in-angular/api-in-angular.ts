import { Component, signal } from '@angular/core';
import { Product, ProductItem, ProductListResponse } from '../services/product';

@Component({
  selector: 'app-api-in-angular',
  imports: [],
  templateUrl: './api-in-angular.html',
  styleUrl: './api-in-angular.css',
})
export class ApiInAngular {
  Productlist = signal<ProductItem[]>([]);

  constructor(private product: Product) {}

  getproductlist() {
    this.product.getProductDatalist().subscribe((data: ProductListResponse) => {
      this.Productlist.set(data.products);
    });
  } // Angular's HttpClient returns an Observable for asynchronous API calls. Observables are lazy, so we use .subscribe() to trigger the request and listen for the emitted data (or errors) once the server responds 

  clearProductData(): void {
    this.Productlist.set([]);
  }
}