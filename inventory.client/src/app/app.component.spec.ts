import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { BFF_LOGIN_URL, SILENT_LOGIN_PROMPT, SILENT_LOGIN_SOURCE } from '../auth/auth-contract';
import { APP_PATHS, INDEX_PATH } from './app-paths';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { NavMenuComponent } from '../nav-menu/nav-menu.component';
import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { By } from '@angular/platform-browser';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { AuthService } from '../auth/auth.service';
import { newHttpsAddress, newText } from '@crgolden/modules/testing';

@Component({ changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-content />` })
class DummyComponent {}

const testRoutes: Routes = [
  { path: INDEX_PATH, component: DummyComponent },
  { path: APP_PATHS.userSession, component: DummyComponent },
];

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  const setup = async (isAuthenticated: boolean) => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterOutlet, NavMenuComponent],
      providers: [
        provideRouter(testRoutes),
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: signal(isAuthenticated),
            isAnonymous: signal(!isAuthenticated),
            logoutUrl: signal(null),
            refresh: vi.fn(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  it('should create the app', async () => {
    await setup(false);
    expect(component).toBeTruthy();
  });

  it('should render nav-menu', async () => {
    await setup(false);
    const navMenu = fixture.debugElement.query(By.directive(NavMenuComponent));
    expect(navMenu).toBeTruthy();
  });

  it('should render router-outlet', async () => {
    await setup(false);
    const routerOutlet = fixture.debugElement.query(By.directive(RouterOutlet));
    expect(routerOutlet).toBeTruthy();
  });

  it('shows silent login iframe when unauthenticated', async () => {
    await setup(false);
    expect(component.iframeVisible()).toBe(true);
    const iframe = fixture.debugElement.query(By.css('#bff-silent-login'));
    expect(iframe).toBeTruthy();
  });

  it('points the silent login iframe at the BFF login with the silent prompt', async () => {
    await setup(false);
    const iframe = fixture.debugElement.query(By.css('#bff-silent-login'));
    expect(iframe.nativeElement.getAttribute('src')).toBe(`${BFF_LOGIN_URL}?${SILENT_LOGIN_PROMPT}`);
  });

  it('does not show silent login iframe when authenticated', async () => {
    await setup(true);
    expect(component.iframeVisible()).toBe(false);
    const iframe = fixture.debugElement.query(By.css('#bff-silent-login'));
    expect(iframe).toBeNull();
  });

  it('onMessage hides iframe and calls refresh when isLoggedIn is true', async () => {
    await setup(false);
    const authService = TestBed.inject(AuthService);
    expect(component.iframeVisible()).toBe(true);

    component.onMessage(
      new MessageEvent(newText(), {
        origin: globalThis.location.origin,
        data: { source: SILENT_LOGIN_SOURCE, isLoggedIn: true },
      }),
    );
    fixture.detectChanges();

    expect(component.iframeVisible()).toBe(false);
    expect(authService.refresh).toHaveBeenCalledOnce();
  });

  it('onMessage ignores a spoofed silent-login result from another origin', async () => {
    await setup(false);
    const authService = TestBed.inject(AuthService);

    component.onMessage(
      new MessageEvent(newText(), {
        origin: new URL(newHttpsAddress()).origin,
        data: { source: SILENT_LOGIN_SOURCE, isLoggedIn: true },
      }),
    );
    fixture.detectChanges();

    expect(component.iframeVisible()).toBe(true);
    expect(authService.refresh).not.toHaveBeenCalled();
  });

  it('onMessage hides iframe but does not call refresh when isLoggedIn is false', async () => {
    await setup(false);
    const authService = TestBed.inject(AuthService);

    component.onMessage(
      new MessageEvent(newText(), {
        origin: globalThis.location.origin,
        data: { source: SILENT_LOGIN_SOURCE, isLoggedIn: false },
      }),
    );
    fixture.detectChanges();

    expect(component.iframeVisible()).toBe(false);
    expect(authService.refresh).not.toHaveBeenCalled();
  });

  it('onMessage ignores messages from unknown sources', async () => {
    await setup(false);
    const authService = TestBed.inject(AuthService);
    const visibleBefore = component.iframeVisible();

    component.onMessage(
      new MessageEvent(newText(), {
        data: { source: newText(), isLoggedIn: true },
      }),
    );

    expect(component.iframeVisible()).toBe(visibleBefore);
    expect(authService.refresh).not.toHaveBeenCalled();
  });
});
