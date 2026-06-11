import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {

  isLoggedIn = false;
  username: string | null = null;
  fullName: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.authService.loggedIn$
      .subscribe(() => {

        this.updateNavBar();

      });

  }

  updateNavBar(): void {

    this.isLoggedIn = this.authService.isLoggedIn();

    this.username = this.authService.getUsername();

    this.fullName = this.authService.getFullName();

  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);

  }

}
