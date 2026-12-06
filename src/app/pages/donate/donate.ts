import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donate',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Donate</span>
        <h1>Help every child learn</h1>
        <p class="lead">
          Your support funds early learning, school programs and skills training for children, girls and youth
          across India.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="donate-grid">
          <article class="card">
            <h3>One-time gift</h3>
            <p>Make a single contribution to support our education programs wherever the need is greatest.</p>
          </article>
          <article class="card">
            <h3>Monthly giving</h3>
            <p>Become a regular supporter and help us plan reliably for children who need consistent learning support.</p>
          </article>
          <article class="card">
            <h3>Corporate partnership</h3>
            <p>Companies can fund programs, employee volunteering and CSR initiatives. Reach out to our team to begin.</p>
          </article>
        </div>

        <div class="donate-cta">
          <h2>Ready to give?</h2>
          <p>Donations are processed securely on our official donation page.</p>
          <div class="cta-actions">
            <a href="https://ladfoundation.in/donation/" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
              Donate Now
            </a>
            <a routerLink="/contact" [queryParams]="{ topic: 'Donation' }" class="btn btn-outline">
              Ask a donation question
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .donate-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .donate-cta {
      margin-top: 64px;
      padding: 56px 40px;
      text-align: center;
      background: var(--primary-600);
      border-radius: 20px;
    }

    .donate-cta h2,
    .donate-cta p {
      color: var(--neutral-0);
    }

    .donate-cta p {
      color: var(--primary-100);
      margin-bottom: 32px;
    }

    .cta-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px;
    }

    .donate-cta .btn-outline {
      color: var(--neutral-0);
      border-color: var(--neutral-0);
    }

    .donate-cta .btn-outline:hover {
      background: rgba(255, 255, 255, 0.12);
      color: var(--neutral-0);
    }

    @media (max-width: 880px) {
      .donate-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 720px) {
      .donate-cta {
        padding: 40px 24px;
      }
    }
  `,
})
export class DonateComponent {}
