import { Component, signal } from '@angular/core';
import { Users } from '../services/users';

@Component({
  selector: 'app-apis-with-json-server',
  imports: [],
  templateUrl: './apis-with-json-server.html',
  styleUrl: './apis-with-json-server.css',
})
export class ApisWithJsonServer {
  user = signal<any[]>([]);

  constructor(private users: Users) {}

  getUserslist() {
    this.users.getUsers().subscribe((data: any) => {
      this.user.set(data);
      console.log(this.user());
    });
  }

  clearUsersData(): void {
    this.user.set([]);
  }
}