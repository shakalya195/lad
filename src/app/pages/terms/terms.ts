import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Legal</span>
        <h1>Terms and Conditions</h1>
        <p class="lead">Last updated: 10 November 2026</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose narrow">
        <p>
          Welcome to the LAD Foundation website. By accessing or using this website you agree to these terms. If you do
          not agree, please do not use the site.
        </p>

        <h2>1. About this website</h2>
        <p>
          This website provides information about LAD Foundation, its programs, partners and
          opportunities. Content is provided for general information and may change without notice.
        </p>

        <h2>2. Use of the website</h2>
        <ul>
          <li>You may browse, read and share our content for personal and non-commercial purposes.</li>
          <li>You must not use the site for unlawful purposes or to interfere with its operation.</li>
          <li>You must not submit false, misleading or abusive information through our forms.</li>
        </ul>

        <h2>3. Intellectual property</h2>
        <p>
          Text, images, logos and other materials on this website belong to LAD Foundation or its licensors. You may not
          reproduce them for commercial use without written permission.
        </p>

        <h2>4. Submissions</h2>
        <p>
          Information and documents you send us through the Contact Us form, including resumes and internship or
          job applications, are used only to respond to you and to consider you for opportunities with LAD Foundation.
          You confirm that you have the right to share any document you upload.
        </p>

        <h2>5. Donations</h2>
        <p>
          Donations are made through our official donation page. Payment terms and receipts are provided by the
          donation platform and are subject to LAD Foundation's donation policies.
        </p>

        <h2>6. Third-party links</h2>
        <p>
          Our website links to third-party sites. We are not responsible for their content or practices, and
          linking does not imply endorsement.
        </p>

        <h2>7. Disclaimer and limitation of liability</h2>
        <p>
          The website is provided "as is" without warranties of any kind. To the fullest extent permitted by law,
          LAD Foundation is not liable for any loss arising from your use of the website.
        </p>

        <h2>8. Changes to these terms</h2>
        <p>We may update these terms from time to time. The date at the top of this page shows when they were last revised.</p>

        <h2>9. Contact</h2>
        <p>
          Questions about these terms can be sent through our <a routerLink="/contact">Contact Us</a> page.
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
export class TermsComponent {}
