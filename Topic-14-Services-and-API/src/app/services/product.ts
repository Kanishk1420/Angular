import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

// What https://dummyjson.com/products sends back: an OBJECT that holds the array, not the array itself
export interface ProductListResponse {
  products: ProductItem[];
  total: number;
  skip: number;
  limit: number;
}

// ONE product inside "products"
export interface ProductItem {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMeta;
  images: string[];
  thumbnail: string;
}

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string; 
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

const url = "https://dummyjson.com/products";
@Injectable({
  // make that service globally available anywhere in your entire project, not tied to just one component.
  providedIn: 'root',
})
export class Product {
  constructor(private http:HttpClient) {
    console.log('product service');
  }
  getProductData() {
    return [
      { name: 'Samsung-S-23', brand: 'Samsung', price: 60000 },
      { name: 'Iphone-16-Pro-Max', brand: 'Apple', price: 50000 },
      { name: 'Samsung-A-73', brand: 'Samsung', price: 50000 },
    ];
  }
  getProductDatalist(){
  return this.http.get<ProductListResponse>(url);
  }
}
