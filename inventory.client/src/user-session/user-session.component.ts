import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from '../auth/auth.service';
import { userSessionClaimTypeId, userSessionClaimValueId, userSessionRowId } from './user-session-ids';
import { PAGE_TITLES, pageTitle } from '../page-title';

const TEMPLATE_URL = './user-session.component.html';

@Component({
  selector: 'app-user-session',
  imports: [],
  templateUrl: TEMPLATE_URL,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserSessionComponent implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly titleService = inject(Title);
  protected readonly userSessionRowId = userSessionRowId;
  protected readonly userSessionClaimTypeId = userSessionClaimTypeId;
  protected readonly userSessionClaimValueId = userSessionClaimValueId;

  ngOnInit(): void {
    this.titleService.setTitle(pageTitle(PAGE_TITLES.userSession));
  }

  public readonly isAuthenticated = this.authService.isAuthenticated;
  public readonly isAnonymous = this.authService.isAnonymous;
  public readonly claims = this.authService.session;
}
