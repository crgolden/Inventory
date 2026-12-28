import { ApplicationConfig, inject, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideNgIconsConfig } from '@ng-icons/core';
import { appInterceptor} from './app.interceptor';
import { AuthService } from '../auth/auth.service';

const SCROLLING_ENABLED = 'enabled';

const ICON_SIZE = '1em';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: SCROLLING_ENABLED })),
    provideHttpClient(
      withInterceptors([appInterceptor])
    ),
    provideAppInitializer(() => {
      const authService = inject(AuthService);
      return authService.initialize();
    }),
    provideNgIconsConfig({ size: ICON_SIZE })
  ]
};
