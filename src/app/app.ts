import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="site-header">
      <div class="container header-inner">
        <a routerLink="/" class="brand" (click)="menuOpen.set(false)">
          <span class="brand-mark">L</span>
          <span class="brand-name">LAD Foundation</span>
        </a>

        <button
          type="button"
          class="menu-toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-nav"
          (click)="menuOpen.set(!menuOpen())"
        >
          <span class="sr-only">Toggle navigation</span>
          <span class="menu-bars" [class.open]="menuOpen()"></span>
        </button>

        <nav id="site-nav" class="site-nav" [class.open]="menuOpen()" aria-label="Main">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-link" (click)="menuOpen.set(false)">Home</a>
          <a routerLink="/work-with-us" routerLinkActive="active" class="nav-link" (click)="menuOpen.set(false)">Work with Us</a>
          <a routerLink="/internships" routerLinkActive="active" class="nav-link" (click)="menuOpen.set(false)">Internships</a>
          <a routerLink="/partners" routerLinkActive="active" class="nav-link" (click)="menuOpen.set(false)">Our Partners</a>
          <a routerLink="/contact" routerLinkActive="active" class="nav-link" (click)="menuOpen.set(false)">Contact Us</a>
          <a routerLink="/donate" class="btn btn-accent nav-donate" (click)="menuOpen.set(false)">Donate</a>
        </nav>
      </div>
    </header>

    <main id="main">
      <router-outlet />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <p class="footer-brand">LAD Foundation</p>
          <p class="footer-tagline">Education and opportunity for every child</p>
        </div>
        <nav class="footer-links" aria-label="Footer">
          <a routerLink="/donate">Donate</a>
          <a routerLink="/work-with-us">Work with Us</a>
          <a routerLink="/internships">Internships</a>
          <a routerLink="/partners">Our Partners</a>
          <a routerLink="/contact">Contact Us</a>
          <a routerLink="/terms">Terms and Conditions</a>
          <a routerLink="/privacy">Privacy Policy</a>
        </nav>
      </div>
      <div class="container footer-copy">
        <p>&copy; {{ year }} LAD Foundation. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: `
    .skip-link {
      position: absolute;
      left: 16px;
      top: -48px;
      z-index: 100;
      padding: 8px 16px;
      background: var(--neutral-0);
      color: var(--primary-600);
      border-radius: 8px;
      transition: top 0.2s ease;
    }

    .skip-link:focus {
      top: 16px;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }

    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: var(--neutral-0);
      border-bottom: 1px solid var(--neutral-200);
      box-shadow: var(--shadow-sm);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 72px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: var(--neutral-900);
    }

    .brand:hover {
      color: var(--neutral-900);
    }

    .brand-mark {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: var(--primary-600);
      color: var(--neutral-0);
      font-weight: 700;
      font-size: 1.25rem;
    }

    .brand-name {
      font-size: 1.25rem;
      font-weight: 700;
    }

    .site-nav {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nav-link {
      padding: 8px 12px;
      border-radius: 8px;
      color: var(--neutral-600);
      font-weight: 600;
      font-size: 0.9375rem;
    }

    .nav-link:hover {
      color: var(--primary-600);
      background: var(--primary-50);
    }

    .nav-link.active {
      color: var(--primary-600);
      background: var(--primary-50);
    }

    .nav-donate {
      margin-left: 8px;
      padding: 10px 20px;
    }

    .menu-toggle {
      display: none;
      width: 44px;
      height: 44px;
      border: 1px solid var(--neutral-200);
      border-radius: 10px;
      background: var(--neutral-0);
      cursor: pointer;
      position: relative;
    }

    .menu-bars,
    .menu-bars::before,
    .menu-bars::after {
      content: '';
      display: block;
      width: 20px;
      height: 2px;
      margin: 0 auto;
      background: var(--neutral-800);
      border-radius: 2px;
      transition: transform 0.25s ease, opacity 0.25s ease;
    }

    .menu-bars {
      position: relative;
    }

    .menu-bars::before {
      position: absolute;
      top: -6px;
      left: 0;
      right: 0;
    }

    .menu-bars::after {
      position: absolute;
      top: 6px;
      left: 0;
      right: 0;
    }

    .menu-bars.open {
      background: transparent;
    }

    .menu-bars.open::before {
      top: 0;
      transform: rotate(45deg);
    }

    .menu-bars.open::after {
      top: 0;
      transform: rotate(-45deg);
    }

    .site-footer {
      background: var(--neutral-900);
      color: var(--neutral-200);
      padding-top: 56px;
    }

    .footer-inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 32px;
      padding-bottom: 40px;
    }

    .footer-brand {
      margin: 0 0 8px;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--neutral-0);
    }

    .footer-tagline {
      margin: 0;
      color: var(--neutral-400);
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 24px;
    }

    .footer-links a {
      color: var(--neutral-200);
      font-size: 0.9375rem;
    }

    .footer-links a:hover {
      color: var(--accent-500);
    }

    .footer-copy {
      border-top: 1px solid var(--neutral-800);
      padding-top: 24px;
      padding-bottom: 24px;
    }

    .footer-copy p {
      margin: 0;
      font-size: 0.875rem;
      color: var(--neutral-400);
    }

    @media (max-width: 880px) {
      .menu-toggle {
        display: block;
      }

      .site-nav {
        position: absolute;
        top: 72px;
        left: 0;
        right: 0;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        padding: 16px 24px 24px;
        background: var(--neutral-0);
        border-bottom: 1px solid var(--neutral-200);
        box-shadow: var(--shadow-md);
        opacity: 0;
        transform: translateY(-8px);
        pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .site-nav.open {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }

      .nav-donate {
        margin: 8px 0 0;
      }
    }
  `,
})
export class App {
  readonly menuOpen = signal(false);
  readonly year = new Date().getFullYear();
}
