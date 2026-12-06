import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-internships',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Internships</span>
        <h1>Learn by working on real education challenges</h1>
        <p class="lead">
          Our internships give students and recent graduates hands-on experience in research, program design,
          field operations and communications.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="intern-grid">
          <article class="card">
            <h3>Research and Evaluation</h3>
            <p>Analyse learning assessment data and help shape the evidence behind our programs.</p>
          </article>
          <article class="card">
            <h3>Field Programs</h3>
            <p>Support teaching activities, community engagement and skills training in the field.</p>
          </article>
          <article class="card">
            <h3>Communications</h3>
            <p>Tell the stories of children, teachers and communities through writing, design and media.</p>
          </article>
        </div>

        <div class="intern-details">
          <div class="prose">
            <h2>Who can apply</h2>
            <ul>
              <li>Students currently enrolled in a degree or diploma program.</li>
              <li>Recent graduates interested in education and development.</li>
              <li>Candidates comfortable working in community settings.</li>
            </ul>
            <h2>What to include</h2>
            <p>Your resume, a short note on why you want to intern with us, and your available start and end dates.</p>
          </div>
          <div class="apply-box">
            <h3>Apply for an internship</h3>
            <p>Send your details and resume through our contact form and choose "Internship" as the topic.</p>
            <a routerLink="/contact" [queryParams]="{ topic: 'Internship' }" class="btn btn-primary">
              Apply now
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .intern-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 64px;
    }

    .intern-details {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 56px;
      align-items: start;
    }

    .apply-box {
      padding: 32px;
      border-radius: var(--radius);
      background: var(--primary-50);
      border: 1px solid var(--primary-100);
    }

    .apply-box p {
      margin-bottom: 24px;
    }

    @media (max-width: 880px) {
      .intern-grid,
      .intern-details {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class InternshipsComponent {}
