import { RouterLink } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
      <section class="hero">
        <h1>Welcome to the LAD Foundation</h1>
        <p>Working together to create lasting change in our community.</p>
        <div class="hero-actions">
          <a routerLink="/donate" class="btn btn-primary">Donate</a>
          <a routerLink="/contact" class="btn btn-secondary">Get in touch</a>
        </div>
      </section>
      <section class="section">
        <h2>What we do</h2>
        <p>Replace this with your mission statement, highlights, and impact stories.</p>
      </section>
    `,
})
export class HomeComponent {}
