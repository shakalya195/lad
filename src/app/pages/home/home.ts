import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="container hero-inner fade-in">
        <div class="hero-copy">
          <span class="eyebrow">LAD Foundation</span>
          <h1>Every child in school and learning well</h1>
          <p class="lead">
            LAD Foundation works to make schools and communities future-ready, so every child, youth and woman has the
            education and opportunities to thrive.
          </p>
          <div class="hero-actions">
            <a routerLink="/donate" class="btn btn-primary">Donate</a>
            <a routerLink="/work-with-us" class="btn btn-outline">Work with Us</a>
          </div>
        </div>
        <img
          class="hero-image"
          src="https://images.pexels.com/photos/3231359/pexels-photo-3231359.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Schoolgirls in uniform listening attentively in a classroom"
        />
      </div>
    </section>

    <section class="stats">
      <div class="container stats-grid">
        <div class="stat">
          <span class="stat-value">7M+</span>
          <span class="stat-label">Children and youth reached in a typical year</span>
        </div>
        <div class="stat">
          <span class="stat-value">26+</span>
          <span class="stat-label">States and union territories</span>
        </div>
        <div class="stat">
          <span class="stat-value">1995</span>
          <span class="stat-label">The year our journey began in Mumbai</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">Our Programs</span>
          <h2>Learning at every stage of life</h2>
          <p class="lead">From early years to youth skilling, our work meets children and communities where they are.</p>
        </div>

        <div class="program-grid">
          <article class="card program-card">
            <h3>Education</h3>
            <p>
              From early childhood to elementary years, we identify learning gaps and build context-based
              solutions, working with children, schools, families and government partners.
            </p>
          </article>
          <article class="card program-card">
            <h3>Second Chance</h3>
            <p>
              The Pratham-Jameel Second Chance Program helps girls and women return to learning, complete
              Grade 10 and pursue new pathways.
            </p>
          </article>
          <article class="card program-card">
            <h3>Vocational Training</h3>
            <p>
              We equip young people with employable skills and connect them to jobs and entrepreneurship
              opportunities.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container split">
        <img
          src="https://images.pexels.com/photos/9037231/pexels-photo-9037231.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Volunteers teaching children outdoors"
          class="split-image"
        />
        <div>
          <span class="eyebrow">Get Involved</span>
          <h2>Be part of the change</h2>
          <p>
            Whether you want to give, build your career with a purpose, or partner with us, there is a place for you
            in our work to put every child in school and learning well.
          </p>
          <div class="hero-actions">
            <a routerLink="/internships" class="btn btn-primary">Explore Internships</a>
            <a routerLink="/contact" class="btn btn-outline">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      padding: 72px 0 96px;
      background: linear-gradient(180deg, var(--primary-50) 0%, var(--neutral-0) 100%);
    }

    .hero-inner {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 56px;
      align-items: center;
    }

    .hero-copy h1 {
      margin-bottom: 24px;
    }

    .hero-copy .lead {
      margin-bottom: 32px;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .hero-image {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: var(--shadow-md);
    }

    .stats {
      background: var(--primary-600);
      color: var(--neutral-0);
      padding: 48px 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      text-align: center;
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .stat-value {
      font-size: clamp(2rem, 4vw, 2.75rem);
      font-weight: 700;
    }

    .stat-label {
      font-size: 0.9375rem;
      color: var(--primary-100);
    }

    .section-heading {
      max-width: 680px;
      margin-bottom: 48px;
    }

    .program-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .split {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
      align-items: center;
    }

    .split-image {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: var(--shadow-md);
    }

    @media (max-width: 960px) {
      .hero-inner,
      .split {
        grid-template-columns: 1fr;
      }

      .program-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 720px) {
      .hero {
        padding: 48px 0 64px;
      }

      .stats-grid,
      .program-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class HomeComponent {}
