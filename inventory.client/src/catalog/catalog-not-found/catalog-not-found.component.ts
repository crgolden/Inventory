import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ButtonPrimaryDirective, PageContainerDirective } from '@crgolden/modules/primitives';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert } from '@ng-icons/lucide';
import { PAGE_TITLES, pageTitle } from '../../page-title';

const TEMPLATE_URL = './catalog-not-found.component.html';

@Component({
  selector: 'app-catalog-not-found',
  imports: [RouterLink, NgIcon, ButtonPrimaryDirective, PageContainerDirective],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideCircleAlert })],
})
export class CatalogNotFoundComponent {

  constructor() {
    inject(Title).setTitle(pageTitle(PAGE_TITLES.productNotFound));
  }
}
