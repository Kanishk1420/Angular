import { Component } from '@angular/core';
import { Product } from '../services/product';

interface ProductData {
  name: string;
  brand: string;
  price: number;
}

@Component({
  selector: 'app-services-in-angular',
  imports: [],
  templateUrl: './services-in-angular.html',
  styleUrl: './services-in-angular.css',
})
export class ServicesInAngular {
  productdata: ProductData[] = [];

  constructor(private productService: Product) {}
  getProductdata(): void {
    this.productdata = this.productService.getProductData();
  }
  clearProductData(): void {
    this.productdata = [];
  }
}
