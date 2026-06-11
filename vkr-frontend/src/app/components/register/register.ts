import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { UserRegisterRequest } from '../../models/user-register-request';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {

  registerData: UserRegisterRequest = {
    username: '',
    password: '',
    fullName: '',
    email: ''
  };

  loading = false;
  error = '';
  success = '';
  showPassword = false;   // для переключения видимости пароля

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onRegister(): void {
    // Простая клиентская валидация
    if (!this.registerData.username?.trim()) {
      this.error = 'Введите имя пользователя';
      return;
    }
    if (!this.registerData.fullName?.trim()) {
      this.error = 'Введите ФИО';
      return;
    }
    if (!this.registerData.email?.trim()) {
      this.error = 'Введите email';
      return;
    }
    if (!this.registerData.password) {
      this.error = 'Введите пароль';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.success = 'Регистрация прошла успешно! Перенаправление на страницу входа...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Ошибка при регистрации: имя пользователя или email уже заняты';
        this.loading = false;
      }
    });
  }
}
