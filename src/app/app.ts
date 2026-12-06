import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <header class="site-header">
        <a routerLink="/" class="brand">
          <span class="brand-mark">LAD</span>
          <span class="brand-name">LAD Foundation</span>
        </a>
        <nav class="site-nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/donate" routerLinkActive="active">Donate</a>
          <a routerLink="/work-with-us" routerLinkActive="active">Work with us</a>
          <a routerLink="/internships" routerLinkActive="active">Internships</a>
          <a routerLink="/partners" routerLinkActive="active">Partners</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
        </nav>
      </header>

      <main class="site-main">
        <router-outlet />
      </main>

      <footer class="site-footer">
        <p>&copy; 2026 LAD Foundation. All rights reserved.</p>
      </footer>
    </div>
  `,
})
export class App {}
