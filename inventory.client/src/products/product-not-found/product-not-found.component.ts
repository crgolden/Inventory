import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ButtonPrimaryDirective, PageContainerDirective } from '@crgolden/modules/primitives';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert } from '@ng-icons/lucide';
import { PAGE_TITLES, pageTitle } from '../../page-title';

const TEMPLATE_URL = './product-not-found.component.html';

@Component({
  selector: 'app-product-not-found',
  imports: [RouterLink, NgIcon, PageContainerDirective, ButtonPrimaryDirective],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideCircleAlert })],
})
export class ProductNotFoundComponent {

  constructor() {
    inject(Title).setTitle(pageTitle(PAGE_TITLES.productNotFound));
  }
}
