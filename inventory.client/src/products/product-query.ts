import type { Params } from '@angular/router';

export const PRODUCT_SEARCH_PARAM = 'q';

export function productSearchFrom(params: Params): string | null {
  const value: unknown = params[PRODUCT_SEARCH_PARAM];
  return typeof value === 'string' && value.length > 0 ? value : null;
}
