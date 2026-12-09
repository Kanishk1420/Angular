import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserData } from '../interface/UserData';

const url = 'http://localhost:3000/users';
@Injectable({
  providedIn: 'root',
})
export class Users {
  constructor(private http: HttpClient) {}
  getUsers() {
    return this.http.get<UserData[]>(url); // the response is an array of users
  }
  saveUsers(user: UserData) {
    return this.http.post<UserData>(url, user);
  }
  deleteUsers(id: number) {
    return this.http.delete(url + '/' + id);
  }
  selectedUsers(id: number) {
    return this.http.get<UserData>(url + '/' + id);
  }
  updateUsers(user: UserData) {
    return this.http.put<UserData>(url + '/' + user.id, user);
  }
  patchUsers(id: number, changes: Partial<UserData>) {
    // Partial means a UserData where every field is optional
    return this.http.patch<UserData>(url + '/' + id, changes);
  }
}
