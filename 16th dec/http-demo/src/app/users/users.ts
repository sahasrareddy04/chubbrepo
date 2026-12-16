import { Component, inject, signal } from '@angular/core';
import { UserService, User } from '../user-service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  userService = inject(UserService);

  users = signal<User[]>([]);

  message = signal('');

  // GET ALL USERS

  loadUsers() {

    this.userService.getUsers().subscribe({

      next: data => {
        this.users.set(data);
        this.message.set('Users loaded');
      },

      error: err => {
        console.log(err);
        this.message.set('Unable to load users');
      }

    });

  }

  // GET USER BY ID

  getUser(id: number) {

    this.userService.getUserById(id).subscribe({

      next: data => {
        console.log(data);
        this.message.set('User found: ' + data.name);
      },

      error: err => {
        console.log(err);
        this.message.set('User could not be retrieved');
      }

    });

  }

  // POST

  addUser() {

    let newUser = {
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      phone: '9876543210',
      website: 'example.com'
    };

    this.userService.addUser(newUser).subscribe({

      next: data => {

        console.log('Created:', data);

        this.users.update(oldUsers => [
          ...oldUsers.filter(u => u.id !== data.id),
          data
        ]);

        this.message.set('User created successfully');

      },

      error: err => console.log(err)

    });

  }

  // PUT

  updateUser(user: User) {

    let updatedUser = {
      ...user,
      name: 'Updated Employee'
    };

    this.userService.updateUser(
      user.id, updatedUser
    ).subscribe({

      next: data => {

        console.log('Updated:', data);

        this.users.update(oldUsers =>
          oldUsers.map(u => u.id === user.id ? data : u)
        );

        this.message.set('User updated successfully');

      },

      error: err => console.log(err)

    });

  }

  // PATCH

  updateEmail(id: number) {

    this.userService.patchUser(id, {
      email: 'updated@example.com'
    }).subscribe({

      next: data => {

        console.log('Patched:', data);

        this.users.update(oldUsers =>
          oldUsers.map(u => u.id === id ? data : u)
        );

        this.message.set('Email updated successfully');

      },

      error: err => console.log(err)

    });

  }

  // DELETE

  deleteUser(id: number) {

    this.userService.deleteUser(id).subscribe({

      next: data => {

        console.log('Deleted:', data);

        this.users.update(oldUsers =>
          oldUsers.filter(u => u.id !== id)
        );

        this.message.set('User deleted successfully');

      },

      error: err => console.log(err)

    });

  }}