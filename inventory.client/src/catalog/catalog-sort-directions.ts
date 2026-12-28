export const CATALOG_SORT_DIRECTIONS = {
  asc: 'asc',
  desc: 'desc',
} as const;

export type CatalogSortDirection = (typeof CATALOG_SORT_DIRECTIONS)[keyof typeof CATALOG_SORT_DIRECTIONS];
