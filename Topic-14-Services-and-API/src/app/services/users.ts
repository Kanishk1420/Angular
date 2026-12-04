import { HttpClient } from '@angular/common/http';
import { Injectable, signal} from '@angular/core';
import { UserData } from '../interface/UserData';

const url = 'http://localhost:3000/users';
@Injectable({
  providedIn: 'root',
})
export class Users {
  selectedUser = signal<UserData | null>(null);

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
  SelectedUsers(id: number) {
    return this.http.get<UserData>(url + '/' + id);
  }
}
