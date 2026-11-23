import { Component } from '@angular/core';
import { Product } from '../services/product';
@Component({
  selector: 'app-services-in-angular',
  imports: [],
  templateUrl: './services-in-angular.html',
  styleUrl: './services-in-angular.css',
})
export class ServicesInAngular {
  productData: {
        name: string;
        brand: string;
        price: number;
      }[]
    | undefined;
  constructor(private productService: Product) {}
  getProductdata() {
    this.productData = this.productService.getProductData();
  }  
}
