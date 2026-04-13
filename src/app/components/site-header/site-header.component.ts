import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="container header-bar">
        <a class="brand" routerLink="/">
          <span class="brand-mark">A2Z</span>
          <span class="brand-text">
            <strong>A2Z Shaadi</strong>
            <span>Wedding vendor marketplace</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Primary navigation">
          <a
            class="nav-link"
            routerLink="/"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            Home
          </a>
          <a class="nav-link" routerLink="/login" routerLinkActive="active">Login</a>
          <a class="nav-link" routerLink="/signup" routerLinkActive="active">Signup</a>
          <a class="nav-link" routerLink="/vendor-register" routerLinkActive="active">Vendors</a>
        </nav>
      </div>
    </header>
  `
})
export class SiteHeaderComponent {}
