import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { newCount, newText } from '@crgolden/modules/testing';
import { CATALOG_PAGE_SIZE, catalogListResolver } from './catalog-list.resolver';
import { CatalogPage, CatalogParams, CatalogService } from './catalog.service';
import { CATALOG_SORT_DIRECTIONS } from './catalog-sort-directions';
import { FIRST_PAGE } from './catalog-query';
import { CATALOG_SORT_COLUMNS } from './catalog-api';

const NO_ROWS = 0;

const PAGE: CatalogPage = { items: [], total: NO_ROWS };

function run(
  service: Partial<CatalogService>,
  queryParams: Record<string, string> = {},
): Promise<CatalogPage | null> {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({ providers: [{ provide: CatalogService, useValue: service }] });

  return new Promise((resolvePromise) => {
    TestBed.runInInjectionContext(() => {
      (
        catalogListResolver({ queryParams } as never, {} as never) as Observable<CatalogPage | null>
      ).subscribe(resolvePromise);
    });
  });
}

describe('catalogListResolver', () => {
  it('resolves the first page the catalog list renders', async () => {
    const result = await run({ getAll: () => of(PAGE) });

    expect(result).toBe(PAGE);
  });

  it('asks for the same page size the component pages by, so the two cannot drift', async () => {
    let received: CatalogParams | undefined;

    await run({
      getAll: (params: CatalogParams) => {
        received = params;
        return of(PAGE);
      },
    });

    expect(received?.pageSize).toBe(CATALOG_PAGE_SIZE);
    expect(received?.page).toBe(FIRST_PAGE);
  });

  it('server-renders the page the URL asks for, so a shared deep link is not page one', async () => {
    const requestedPage = newCount() + 1;
    const term = newText();
    let received: CatalogParams | undefined;

    await run(
      {
        getAll: (params: CatalogParams) => {
          received = params;
          return of(PAGE);
        },
      },
      { page: String(requestedPage), orderBy: CATALOG_SORT_COLUMNS.brand, orderDir: CATALOG_SORT_DIRECTIONS.desc, q: term },
    );

    expect(received?.page).toBe(requestedPage);
    expect(received?.orderBy).toBe(CATALOG_SORT_COLUMNS.brand);
    expect(received?.orderDir).toBe(CATALOG_SORT_DIRECTIONS.desc);
    expect(received?.search).toBe(term);
  });

  it('asks for the whole catalog when the URL carries an empty term', async () => {
    let received: CatalogParams | undefined;

    await run(
      {
        getAll: (params: CatalogParams) => {
          received = params;
          return of(PAGE);
        },
      },
      { q: document.createElement('input').value },
    );

    expect(received?.pageSize).toBe(CATALOG_PAGE_SIZE);
    expect(received?.search).toBeUndefined();
  });

  it('ignores a page that is not a positive whole number', async () => {
    let received: CatalogParams | undefined;

    await run(
      {
        getAll: (params: CatalogParams) => {
          received = params;
          return of(PAGE);
        },
      },
      { page: String(-newCount()) },
    );

    expect(received?.page).toBe(FIRST_PAGE);
  });

  it('degrades to null so the route activates and the page reports the failure', async () => {
    const result = await run({ getAll: () => throwError(() => new Error(newText())) });

    expect(result).toBeNull();
  });
});
