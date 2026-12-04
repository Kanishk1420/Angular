import { Component, signal } from '@angular/core';
import { Users } from '../services/users';
import { UserData } from '../interface/UserData';

@Component({
  imports: [],
  selector: 'app-delete-apis-with-json-server',
  styleUrl: './delete-apis-with-json-server.css',
  templateUrl: './delete-apis-with-json-server.html',
})
export class DeleteApisWithJsonServer {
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

  deleteUser(id: number) {
    this.users.deleteUsers(id).subscribe(() => {
      this.getUserslist();
    });
  }

  selectUser(id: number) {
    this.users.SelectedUsers(id).subscribe((data: UserData) => {
      this.users.selectedUser.set(data);
    });
  }
}
