import { Routes } from '@angular/router';
import { APP_PATHS, INDEX_PATH, ROUTE_ID_PARAMETER } from '../app/app-paths';
import { RERUN_ON_PARAMETER_CHANGE } from '../list-navigation';
import { catalogResolver } from './catalog.resolver';
import { catalogListResolver } from './catalog-list.resolver';

export const catalogRoutes: Routes = [
  {
    path: INDEX_PATH,
    runGuardsAndResolvers: RERUN_ON_PARAMETER_CHANGE,
    resolve: { catalog: catalogListResolver },
    loadComponent: () =>
      import('./catalog-list/catalog-list.component').then(m => m.CatalogListComponent),
  },
  {
    path: APP_PATHS.notFound,
    loadComponent: () =>
      import('./catalog-not-found/catalog-not-found.component').then(m => m.CatalogNotFoundComponent),
  },
  {
    path: `:${ROUTE_ID_PARAMETER}`,
    resolve: { product: catalogResolver },
    loadComponent: () =>
      import('./catalog-detail/catalog-detail.component').then(m => m.CatalogDetailComponent),
  },
];
