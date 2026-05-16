import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  message = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  login() {

    if (this.username && this.password) {
      this.auth.login();                 // ✅ SET LOGIN
      this.router.navigate(['/dashboard']);
    } else {
      this.message = ' Invalid login details';
    }
  }
}


