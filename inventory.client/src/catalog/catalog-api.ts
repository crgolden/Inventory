import { escapeODataLiteral } from '../odata';

export const CATALOG_ODATA_URL = '/catalog/api/odata/CatalogProducts';

export const CATALOG_SORT_COLUMNS = {
  name: 'Name',
  brand: 'Brand',
  category: 'Category',
  msrpPrice: 'MsrpPrice',
} as const;

export type CatalogSortColumn = (typeof CATALOG_SORT_COLUMNS)[keyof typeof CATALOG_SORT_COLUMNS];

export function nameContainsFilter(term: string): string {
  return `contains(tolower(Name), tolower('${escapeODataLiteral(term)}'))`;
}
