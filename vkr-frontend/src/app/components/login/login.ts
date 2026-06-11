import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { UserLoginRequest } from '../../models/user-login-request';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {

  loginData: UserLoginRequest = { username: '', password: '' };
  loading = false;
  error = '';
  showPassword = false;   // для переключения видимости

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    if (!this.loginData.username?.trim()) {
      this.error = 'Введите имя пользователя или email';
      return;
    }
    if (!this.loginData.password) {
      this.error = 'Введите пароль';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.loginData).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Неверное имя пользователя или пароль';
        this.loading = false;
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  fillDemoCredentials(): void {
    this.loginData = {
      username: 'demo@example.com',
      password: 'demo123'
    };
    this.error = '';
  }
}
