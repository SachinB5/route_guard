import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl(''),
  });

  private authService = inject(AuthService);
  private router = inject(Router);

  loginList: any;
  onSubmit() {
    if (
      this.loginForm.controls.username.value == 'admin' &&
      this.loginForm.controls.password.value == '123'
    ) {
      localStorage.setItem('logindata', this.loginForm.controls.username.value);
      this.router.navigateByUrl('dashboard');
    } else {
      alert('invalid credentials');
    }
  }
}
