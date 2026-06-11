import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { UserProfile } from '../../models/user-profile';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {

  userId = 1;
  profile: UserProfile = {};
  loading = true;
  saving = false;
  successMessage = '';

  activityLevels = [
    { value: 'SEDENTARY', label: 'Сидячий образ жизни' },
    { value: 'LIGHT', label: 'Лёгкая активность' },
    { value: 'MODERATE', label: 'Умеренная активность' },
    { value: 'ACTIVE', label: 'Активный образ жизни' },
    { value: 'VERY_ACTIVE', label: 'Очень активный' }
  ];

  goals = [
    { value: 'LOSE_WEIGHT', label: 'Похудение' },
    { value: 'MAINTAIN', label: 'Поддержание веса' },
    { value: 'GAIN_WEIGHT', label: 'Набор массы' }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.apiService.getUserProfile(this.userId).subscribe({
      next: (data) => {
        this.profile = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  saveProfile(): void {
    this.saving = true;
    this.apiService.updateUserProfile(this.userId, this.profile).subscribe({
      next: () => {
        this.successMessage = 'Профиль успешно сохранён!';
        setTimeout(() => this.successMessage = '', 3000);
        this.saving = false;
      },
      error: (err) => {
        console.error(err);
        alert('Ошибка при сохранении профиля');
        this.saving = false;
      }
    });
  }
}
