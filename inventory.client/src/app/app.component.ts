import { AfterViewInit, Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { PageContainerDirective } from '@crgolden/modules/primitives';
import { NavMenuComponent } from '../nav-menu/nav-menu.component';
import { AuthService } from '../auth/auth.service';
import { SILENT_LOGIN_SOURCE } from '../auth/auth-contract';
import { PAGE_TITLES, pageTitle } from '../page-title';

const WINDOW_MESSAGE = '(window:message)';

const HANDLE_MESSAGE = 'onMessage($event)';

const TEMPLATE_URL = './app.component.html';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavMenuComponent, PageContainerDirective],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', [WINDOW_MESSAGE]: HANDLE_MESSAGE },
})
export class AppComponent implements AfterViewInit {

  private readonly authService: AuthService = inject(AuthService);
  private readonly titleService: Title = inject(Title);

  public readonly iframeVisible = signal(false);

  ngAfterViewInit(): void {
    this.titleService.setTitle(pageTitle(PAGE_TITLES.home));

    if (this.authService.isAuthenticated()) {
      return;
    }

    this.iframeVisible.set(true);
  }

  onMessage(event: MessageEvent): void {
    if (event.origin !== globalThis.location.origin) {
      return;
    }

    const msg = event.data as { source?: string; isLoggedIn?: boolean } | null;
    if (msg?.source !== SILENT_LOGIN_SOURCE) {
      return;
    }

    this.iframeVisible.set(false);
    if (msg.isLoggedIn !== true) {
      return;
    }

    this.authService.refresh();
  }
}
