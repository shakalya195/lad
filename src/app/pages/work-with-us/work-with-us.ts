import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-work-with-us',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Work with Us</span>
        <h1>Build a career that changes lives</h1>
        <p class="lead">
          Join a team of educators, researchers, program managers and field staff working to make learning
          possible for every child.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container two-column">
        <div class="prose">
          <h2>Why join LAD Foundation</h2>
          <ul>
            <li>Work on programs that reach millions of children and youth each year.</li>
            <li>Learn from evidence: our approaches are rigorously evaluated and shared widely.</li>
            <li>Grow across locations, from community work to national-level initiatives.</li>
            <li>Be part of a mission-driven culture that values curiosity and ownership.</li>
          </ul>

          <h2>How to apply</h2>
          <p>
            We review opportunities as they open. Send us your resume and a short note about the role that suits you,
            and our team will get in touch when a matching position is available.
          </p>
        </div>

        <aside class="card apply-card">
          <h3>Ready to apply?</h3>
          <p>Upload your resume and tell us about yourself through our contact form.</p>
          <a routerLink="/contact" [queryParams]="{ topic: 'Work with us' }" class="btn btn-primary">
            Submit your resume
          </a>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .two-column {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 56px;
      align-items: start;
    }

    .apply-card {
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: flex-start;
    }

    .apply-card p {
      margin: 0;
    }

    @media (max-width: 880px) {
      .two-column {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class WorkWithUsComponent {}
