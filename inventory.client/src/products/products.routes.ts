import { Routes } from '@angular/router';
import { APP_PATHS, INDEX_PATH, ROUTE_ID_PARAMETER } from '../app/app-paths';
import { RERUN_ON_PARAMETER_CHANGE } from '../list-navigation';
import { productResolver } from './product.resolver';
import { productListResolver } from './product-list.resolver';

export const productRoutes: Routes = [
  {
    path: INDEX_PATH,
    runGuardsAndResolvers: RERUN_ON_PARAMETER_CHANGE,
    resolve: { products: productListResolver },
    loadComponent: () =>
      import('./product-list/product-list.component').then(m => m.ProductListComponent),
  },
  {
    path: APP_PATHS.newProduct,
    loadComponent: () =>
      import('./product-form/product-form.component').then(m => m.ProductFormComponent),
  },
  {
    path: APP_PATHS.notFound,
    loadComponent: () =>
      import('./product-not-found/product-not-found.component').then(m => m.ProductNotFoundComponent),
  },
  {
    path: `:${ROUTE_ID_PARAMETER}`,
    resolve: { product: productResolver },
    loadComponent: () =>
      import('./product-detail/product-detail.component').then(m => m.ProductDetailComponent),
  },
  {
    path: `:${ROUTE_ID_PARAMETER}/${APP_PATHS.edit}`,
    resolve: { product: productResolver },
    loadComponent: () =>
      import('./product-form/product-form.component').then(m => m.ProductFormComponent),
  },
];
