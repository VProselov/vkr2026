import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideZoneChangeDetection } from '@angular/core';
import { authInterceptor } from './app/services/auth-interceptor';
import { App } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    // Решение проблемы с обновлением интерфейса
    provideZoneChangeDetection({
      eventCoalescing: true,
      runCoalescing: true
    }),

    provideRouter(routes),
    provideHttpClient(
          withInterceptors([authInterceptor])
        )
  ]
})
  .catch((err) => console.error(err));
