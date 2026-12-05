import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <h1>Welcome to the LAD Foundation</h1>
      <p>Working together to create lasting change in our community.</p>
      <div class="hero-actions">
        <a routerLink="/programs" class="btn btn-primary">Explore our programs</a>
        <a routerLink="/contact" class="btn btn-secondary">Get in touch</a>
      </div>
    </section>

    <section class="section">
      <h2>What we do</h2>
      <p>This is a starting point. Add your content and components here as you build the site.</p>
    </section>
  `,
})
export class Home {}
