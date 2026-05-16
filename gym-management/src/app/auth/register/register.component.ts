import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    contact: ''
  };

  message = '';
  success = false;

  constructor(private router: Router) {}

  register() {

    //  SIMPLE VALIDATION
    if (
      !this.user.firstName ||
      !this.user.lastName ||
      !this.user.email ||
      !this.user.password ||
      !this.user.contact
    ) {
      this.message = ' Registration failed. Please fill all fields.';
      this.success = false;
      return;
    }

    //  Yahan future me backend call hoga
    this.message = ' Registration successful!';
    this.success = true;

    // 2 sec baad HOME page
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 2000);
  }
}
