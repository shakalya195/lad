import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Our Partners</span>
        <h1>Working together for learning</h1>
        <p class="lead">
          We are grateful to the foundations, companies, individuals and sister organisations who make our work
          possible.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="group-title">Supporters and partners</h2>
        <div class="partner-grid">
          @for (partner of partners; track partner) {
            <div class="partner-card">{{ partner }}</div>
          }
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container">
        <h2 class="group-title">Related organisations</h2>
        <div class="partner-grid">
          @for (org of relatedOrganisations; track org.name) {
            <a class="partner-card partner-link" [href]="org.url" target="_blank" rel="noopener noreferrer">
              {{ org.name }}
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .group-title {
      margin-bottom: 32px;
    }

    .partner-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }

    .partner-card {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 96px;
      padding: 24px;
      background: var(--neutral-0);
      border: 1px solid var(--neutral-200);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      color: var(--neutral-800);
      font-weight: 600;
      text-align: center;
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    }

    .partner-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: var(--primary-500);
    }

    .partner-link {
      color: var(--neutral-800);
    }

    .partner-link:hover {
      color: var(--primary-600);
    }

    @media (max-width: 960px) {
      .partner-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 600px) {
      .partner-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  `,
})
export class PartnersComponent {
  readonly partners = [
    'Adobe',
    'EAA',
    'Google',
    'Hemant Goradia',
    'Jaideep Khanna',
    'Schmidt',
    'SMFT',
    'Sulzer',
    'UBS',
    'WD',
  ];

  readonly relatedOrganisations = [
    { name: 'ASER Centre', url: 'https://asercentre.org/' },
    { name: 'Pratham Infotech Foundation', url: 'http://www.pif.org.in/' },
    { name: 'Pratham Shah Centre (Pradigi)', url: 'https://www.pradigi.org/' },
    { name: 'Pratham International', url: 'https://prathaminternational.org/' },
  ];
}
