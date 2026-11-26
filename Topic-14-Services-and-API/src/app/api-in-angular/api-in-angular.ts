import { Component } from '@angular/core';
import { Product } from '../services/product';
@Component({
  selector: 'app-api-in-angular',
  imports: [],
  templateUrl: './api-in-angular.html',
  styleUrl: './api-in-angular.css',
})
export class ApiInAngular {
Productlist:any
constructor(private Product:Product){}
ngOnInit(){
this.Product.getProductDatalist().subscribe((data:any)=>{
console.log(data);
this.Productlist=data.products
}) // Angular's HttpClient returns an Observable for asynchronous API calls. Observables are lazy, so we use .subscribe() to trigger the request and listen for the emitted data (or errors) once the server responds  
}
}
