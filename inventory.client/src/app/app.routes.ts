import { Routes } from '@angular/router';
import { authGuard } from '../auth/auth.guard';
import { APP_PATHS, INDEX_PATH } from './app-paths';

export const routes: Routes = [
  {
    path: INDEX_PATH,
    loadComponent: () =>
      import('../home/home.component').then(m => m.HomeComponent),
  },
  {
    path: APP_PATHS.catalog,
    loadChildren: () =>
      import('../catalog/catalog.routes').then(m => m.catalogRoutes),
  },
  {
    path: APP_PATHS.products,
    canActivate: [authGuard],
    loadChildren: () =>
      import('../products/products.routes').then(m => m.productRoutes),
  },
  {
    path: APP_PATHS.userSession,
    loadComponent: () =>
      import('../user-session/user-session.component').then(m => m.UserSessionComponent),
  },
];
