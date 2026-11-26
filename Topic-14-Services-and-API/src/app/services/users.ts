import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const url = "http://localhost:3000/users"
@Injectable({
  providedIn: 'root',
})
export class Users {

  constructor(private http:HttpClient) {}
  getUsers(){
    return this.http.get(url)
  }
}