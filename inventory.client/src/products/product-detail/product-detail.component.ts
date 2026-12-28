import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {
  ButtonGhostSmallDirective,
  ButtonPrimaryDirective,
  ButtonSecondaryDirective,
  CardDirective,
  PageContainerDirective,
} from '@crgolden/modules/primitives';
import { InventoryItemView } from '../inventory-item.model';
import { APP_PATHS } from '../../app/app-paths';
import { PAGE_TITLES, pageTitle } from '../../page-title';

export const PRODUCT_DETAIL_ACTION_LABELS = {
  edit: 'Edit',
  findManual: 'Find Manual',
} as const;

const TEMPLATE_URL = './product-detail.component.html';

@Component({
  selector: 'app-product-detail',
  imports: [
    RouterLink,
    PageContainerDirective,
    CardDirective,
    ButtonPrimaryDirective,
    ButtonSecondaryDirective,
    ButtonGhostSmallDirective,
  ],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailComponent implements OnInit {

  private readonly titleService = inject(Title);
  private readonly route = inject(ActivatedRoute);

  readonly product = signal<InventoryItemView | null>(null);
  protected readonly editSegment = APP_PATHS.edit;
  protected readonly actionLabels = PRODUCT_DETAIL_ACTION_LABELS;

  ngOnInit(): void {
    const product = this.route.snapshot.data['product'] as InventoryItemView;
    this.titleService.setTitle(pageTitle(product.name ?? PAGE_TITLES.product));
    this.product.set(product);
  }
}
