import { Component, signal } from '@angular/core';
import { Users } from '../services/users';
import { UserData } from '../interface/UserData';

@Component({
  selector: 'app-get-apis-with-json-server',
  imports: [],
  templateUrl: './get-apis-with-json-server.html',
  styleUrl: './get-apis-with-json-server.css',
})
export class GetApisWithJsonServer {
  user = signal<UserData[]>([]);

  constructor(private users: Users) {}

  getUserslist() {
    this.users.getUsers().subscribe((data: UserData[]) => {
      this.user.set(data);
      console.log(this.user());
    });
  }

  clearUsersData(): void {
    this.user.set([]);
  }
}