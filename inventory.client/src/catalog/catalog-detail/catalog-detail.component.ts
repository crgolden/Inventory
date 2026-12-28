import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {
  ButtonGhostSmallDirective,
  ButtonPrimaryDirective,
  CardDirective,
  PageContainerDirective,
} from '@crgolden/modules/primitives';
import { CatalogProduct } from '../catalog-product.model';
import { PAGE_TITLES, pageTitle } from '../../page-title';

const TEMPLATE_URL = './catalog-detail.component.html';

@Component({
  selector: 'app-catalog-detail',
  imports: [RouterLink, ButtonGhostSmallDirective, ButtonPrimaryDirective, CardDirective, PageContainerDirective],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogDetailComponent implements OnInit {

  private readonly titleService = inject(Title);
  private readonly route = inject(ActivatedRoute);

  readonly product = signal<CatalogProduct | null>(null);

  ngOnInit(): void {
    const product = this.route.snapshot.data['product'] as CatalogProduct;
    this.titleService.setTitle(pageTitle(product.name ?? PAGE_TITLES.product));
    this.product.set(product);
  }
}
