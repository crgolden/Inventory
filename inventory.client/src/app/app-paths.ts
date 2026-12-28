export const APP_PATHS = {
  catalog: 'catalog',
  products: 'products',
  userSession: 'user-session',
  notFound: 'not-found',
  newProduct: 'new',
  edit: 'edit',
} as const;

const ROOT_URL = '/';

export const INDEX_PATH = ROOT_URL.slice(1);

export const ROUTE_ID_PARAMETER = 'id';

export const CATALOG_URL = `/${APP_PATHS.catalog}`;

export const PRODUCTS_URL = `/${APP_PATHS.products}`;

export const CATALOG_NOT_FOUND_URL = `${CATALOG_URL}/${APP_PATHS.notFound}`;

export const PRODUCTS_NOT_FOUND_URL = `${PRODUCTS_URL}/${APP_PATHS.notFound}`;

export const NEW_PRODUCT_URL = `${PRODUCTS_URL}/${APP_PATHS.newProduct}`;
