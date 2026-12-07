import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Users } from '../services/users';
import { UserData } from '../interface/UserData';

@Component({
  selector: 'app-apis-with-json-server',
  imports: [FormsModule],
  templateUrl: './apis-with-json-server.html',
  styleUrl: './apis-with-json-server.css',
})
export class ApisWithJsonServer {
  user = signal<UserData[]>([]);
  selectedUser = signal<UserData | null>(null);

  constructor(private users: Users) {}

  getUserslist() {
    this.users.getUsers().subscribe((data: UserData[]) => {
      this.user.set(data);
    });
  }

  clearUsersData(): void {
    this.user.set([]);
  }

  addUser(user: UserData) {
    const selected = this.selectedUser();
    if (!selected) {
      this.users.saveUsers(user).subscribe((data: UserData) => {
        console.log(data);
        this.getUserslist();
      });
    } else {
      // update user
      user.id = selected.id;
      this.users.updateUsers(user).subscribe((data: UserData) => {
        console.log(data);
        // clear the selected user so the form empties and the button goes back to Add User:
        this.selectedUser.set(null);
        this.getUserslist();
      });
    }
  }

  selectUser(id: number) {
    this.users.selectedUsers(id).subscribe((data: UserData) => {
      this.selectedUser.set(data);
    });
  }

  deleteUser(id: number) {
    this.users.deleteUsers(id).subscribe(() => {
      this.getUserslist();
    });
  }

  updateUser(id: number, email: string, age: number) {
    this.users.patchUsers(id, { email: email, age: age }).subscribe((data: UserData) => {
      console.log(data);
      this.getUserslist();
    });
  }
}
