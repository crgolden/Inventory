export const SITE_NAME = 'Inventory';

export const PAGE_TITLES = {
  home: 'Home',
  catalog: 'Catalog',
  product: 'Product',
  productNotFound: 'Product Not Found',
  myProducts: 'My Products',
  newProduct: 'New Product',
  editProduct: 'Edit Product',
  userSession: 'User Session',
} as const;

export function pageTitle(page: string): string {
  return `${SITE_NAME} | ${page}`;
}
