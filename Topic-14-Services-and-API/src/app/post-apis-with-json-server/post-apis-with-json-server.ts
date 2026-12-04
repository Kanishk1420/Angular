import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserData } from '../interface/UserData';
import { Users } from '../services/users';

@Component({
  imports: [FormsModule],
  selector: 'app-post-apis-with-json-server',
  styleUrl: './post-apis-with-json-server.css',
  templateUrl: './post-apis-with-json-server.html',
})
export class PostApisWithJsonServer {
  constructor(public UserService: Users) {}
  users: UserData[] = [];
  addUser(user: UserData) {
    if (!this.UserService.selectedUser()) {
      this.UserService.saveUsers(user).subscribe((data: UserData) => {
        console.log(data);
      });
    } else {
      console.log("Updated user", user);
    }
  }
}
