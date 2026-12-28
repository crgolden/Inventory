import { Params } from '@angular/router';
import { CatalogSortColumn, CATALOG_SORT_COLUMNS } from './catalog-api';
import { CatalogSortDirection, CATALOG_SORT_DIRECTIONS } from './catalog-sort-directions';

export { CATALOG_PAGE_SIZE } from './catalog-page-size';

export const FIRST_PAGE = 1;

const SORT_COLUMNS: ReadonlySet<string> = new Set<CatalogSortColumn>(Object.values(CATALOG_SORT_COLUMNS));

export function catalogSearchFrom(params: Params): string | null {
  const value: unknown = params['q'];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

export function catalogOrderByFrom(params: Params): CatalogSortColumn {
  const value: unknown = params['orderBy'];
  return typeof value === 'string' && SORT_COLUMNS.has(value)
    ? (value as CatalogSortColumn)
    : CATALOG_SORT_COLUMNS.name;
}

export function catalogOrderDirFrom(params: Params): CatalogSortDirection {
  return params['orderDir'] === CATALOG_SORT_DIRECTIONS.desc ? CATALOG_SORT_DIRECTIONS.desc : CATALOG_SORT_DIRECTIONS.asc;
}

export function catalogPageFrom(params: Params): number {
  const requested = Number(params['page']);
  return Number.isInteger(requested) && requested > 0 ? requested : FIRST_PAGE;
}
