import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ButtonGhostSmallDirective, ButtonSecondaryDirective, PageContainerDirective } from '@crgolden/modules/primitives';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayoutGrid, lucideSearch } from '@ng-icons/lucide';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { CatalogPage } from '../catalog.service';
import { CatalogSortColumn, CATALOG_SORT_COLUMNS } from '../catalog-api';
import { CatalogSortDirection, CATALOG_SORT_DIRECTIONS } from '../catalog-sort-directions';
import { KEEP_QUERY_PARAMETERS, SEARCH_DEBOUNCE_MILLISECONDS } from '../../list-navigation';
import { CatalogProduct } from '../catalog-product.model';
import { viewProductId } from '../../view-product-ids';
import { catalogNameId, catalogRowId } from '../../catalog-row-ids';
import {
  CATALOG_PAGE_SIZE,
  FIRST_PAGE,
  catalogOrderByFrom,
  catalogOrderDirFrom,
  catalogPageFrom,
  catalogSearchFrom,
} from '../catalog-query';
import { PAGE_TITLES, pageTitle } from '../../page-title';

export const CATALOG_LOAD_ERROR = 'Could not load the catalog. Please try again.';

const PREVIOUS_PAGE_ID = 'catalog-prev-page';

const NEXT_PAGE_ID = 'catalog-next-page';

const TEMPLATE_URL = './catalog-list.component.html';

@Component({
  selector: 'app-catalog-list',
  imports: [RouterLink, FormsModule, NgIcon, ButtonGhostSmallDirective, ButtonSecondaryDirective, PageContainerDirective],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideLayoutGrid, lucideSearch })],
})
export class CatalogListComponent implements OnInit {

  private readonly titleService = inject(Title);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly items = signal<CatalogProduct[]>([]);
  readonly total = signal(0);
  readonly error = signal<string | null>(null);
  readonly searchTerm = signal<string | null>(null);
  readonly orderBy = signal<CatalogSortColumn>(CATALOG_SORT_COLUMNS.name);
  readonly orderDir = signal<CatalogSortDirection>(CATALOG_SORT_DIRECTIONS.asc);
  readonly page = signal(FIRST_PAGE);

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / CATALOG_PAGE_SIZE)));
  readonly showingFrom = computed(() =>
    this.items().length === 0 ? 0 : (this.page() - 1) * CATALOG_PAGE_SIZE + 1
  );
  readonly showingTo = computed(() => (this.page() - 1) * CATALOG_PAGE_SIZE + this.items().length);
  readonly hasPrevPage = computed(() => this.page() > FIRST_PAGE);
  readonly hasNextPage = computed(() => this.page() < this.totalPages());
  protected readonly sortColumns = CATALOG_SORT_COLUMNS;
  protected readonly sortDirections = CATALOG_SORT_DIRECTIONS;
  readonly prevPageId = PREVIOUS_PAGE_ID;
  protected readonly viewProductId = viewProductId;
  protected readonly catalogRowId = catalogRowId;
  protected readonly catalogNameId = catalogNameId;
  readonly nextPageId = NEXT_PAGE_ID;

  private readonly search$ = new Subject<string>();

  ngOnInit(): void {
    this.titleService.setTitle(pageTitle(PAGE_TITLES.catalog));

    this.search$.pipe(
      debounceTime(SEARCH_DEBOUNCE_MILLISECONDS),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(term => {
      this.writeListStateToUrl({ q: term.length > 0 ? term : null }, true);
    });

    this.route.data.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
      const resolved = (data['catalog'] ?? null) as CatalogPage | null;
      if (resolved === null) {
        this.error.set(CATALOG_LOAD_ERROR);
        this.items.set([]);
        this.total.set(0);
        return;
      }
      this.error.set(null);
      this.items.set(resolved.items);
      this.total.set(resolved.total);
    });

    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      this.readControlsFrom(params);
    });
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
    this.search$.next(term);
  }

  sortParams(column: CatalogSortColumn): Params {
    const orderDir = this.orderBy() === column && this.orderDir() === CATALOG_SORT_DIRECTIONS.asc
      ? CATALOG_SORT_DIRECTIONS.desc
      : CATALOG_SORT_DIRECTIONS.asc;
    return {
      orderBy: column === CATALOG_SORT_COLUMNS.name ? null : column,
      orderDir: orderDir === CATALOG_SORT_DIRECTIONS.asc ? null : orderDir,
      page: null,
    };
  }

  pageParams(page: number): Params {
    return { page: page <= FIRST_PAGE ? null : page };
  }

  private readControlsFrom(params: Params): void {
    const search = catalogSearchFrom(params);
    if (this.searchTerm() !== search) {
      this.searchTerm.set(search);
    }
    this.orderBy.set(catalogOrderByFrom(params));
    this.orderDir.set(catalogOrderDirFrom(params));
    this.page.set(catalogPageFrom(params));
  }

  private writeListStateToUrl(queryParams: Params, replaceUrl = false): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ...queryParams, page: null },
      queryParamsHandling: KEEP_QUERY_PARAMETERS,
      replaceUrl,
    });
  }
}
