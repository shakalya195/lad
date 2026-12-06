import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p class="lead">Last updated: 10 November 2026</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose narrow">
        <p>
          LAD Foundation respects your privacy. This policy explains what information we collect
          through this website, how we use it and the choices you have.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>Details you give us in the Contact Us form: name, email address, phone number (optional), topic and message.</li>
          <li>A resume or CV, if you choose to upload one.</li>
          <li>Basic technical information, such as browser type, that is needed to run the website.</li>
        </ul>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To respond to your enquiry.</li>
          <li>To consider your application for a job, internship or partnership.</li>
          <li>To keep the website secure and working correctly.</li>
        </ul>

        <h2>3. Storage and sharing</h2>
        <p>
          Form submissions and uploaded resumes are stored securely and are accessible only to authorised LAD Foundation staff.
          We do not sell your personal information. We share it only where required by law or with service providers
          who help us run the website, under appropriate safeguards.
        </p>

        <h2>4. Retention</h2>
        <p>
          We keep enquiries and applications only for as long as needed for the purposes above, or as required by law.
          You can ask us to delete your information at any time.
        </p>

        <h2>5. Your rights</h2>
        <p>
          You may ask to access, correct or delete the personal information we hold about you, or to withdraw consent
          for us to contact you. Reach out through our Contact Us page and we will respond within a reasonable time.
        </p>

        <h2>6. Cookies and links</h2>
        <p>
          We do not use advertising cookies on this website. Pages we link to, such as our donation page, have their
          own privacy practices, which we encourage you to review.
        </p>

        <h2>7. Children's information</h2>
        <p>
          Our website is intended for adults. Please do not submit personal information about a child through the
          contact form. If you are concerned about a child's welfare, please contact the relevant local authorities.
        </p>

        <h2>8. Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top of this page shows when it was last revised.</p>

        <h2>9. Contact</h2>
        <p>
          For privacy questions, please use our <a routerLink="/contact">Contact Us</a> page.
        </p>
      </div>
    </section>
  `,
  styles: `
    .narrow {
      max-width: 780px;
    }
  `,
})
export class PrivacyComponent {}
