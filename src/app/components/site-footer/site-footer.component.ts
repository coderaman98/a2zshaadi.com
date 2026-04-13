import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-column">
            <a class="brand" routerLink="/">
              <span class="brand-mark">A2Z</span>
              <span class="brand-text">
                <strong>A2Z Shaadi</strong>
                <span>Discover wedding vendors across India</span>
              </span>
            </a>
            <p class="footer-copy">
              A2Z Shaadi brings venues, photographers, decorators, makeup artists, planners,
              and caterers together in one marketplace so couples can plan faster.
            </p>
          </div>

          <div class="footer-column">
            <h3>Explore</h3>
            <div class="footer-list">
              <a routerLink="/">Vendor marketplace</a>
              <a routerLink="/signup">Create account</a>
              <a routerLink="/vendor-register">Join as vendor</a>
            </div>
          </div>

          <div class="footer-column">
            <h3>Popular</h3>
            <div class="footer-list">
              <span>Venues in Jaipur</span>
              <span>Photographers in Delhi</span>
              <span>Bridal makeup in Lucknow</span>
            </div>
          </div>

          <div class="footer-column">
            <h3>Support</h3>
            <div class="footer-list">
              <a routerLink="/login">Customer login</a>
              <a routerLink="/signup">Plan a wedding</a>
              <span>hello@a2zshaadi.com</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>{{ year }} A2Z Shaadi. All rights reserved.</span>
          <span>Built as an Angular marketplace starter.</span>
        </div>
      </div>
    </footer>
  `
})
export class SiteFooterComponent {
  readonly year = new Date().getFullYear();
}
