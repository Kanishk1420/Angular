import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface UserData {
  id: number;
  name: string;
  age: number;
  email: string;
}

const url = "http://localhost:3000/users"
@Injectable({
  providedIn: 'root',
})
export class Users {

  constructor(private http:HttpClient) {}
  getUsers(){
    return this.http.get<UserData[]>(url) // the response is an array of users
  }
}