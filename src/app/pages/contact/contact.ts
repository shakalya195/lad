import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ContactService, RESUME_ACCEPT, RESUME_MAX_BYTES } from '../../contact.service';

const TOPICS = ['General enquiry', 'Work with us', 'Internship', 'Donation', 'Partnership'];
const RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-hero">
      <div class="container fade-in">
        <span class="eyebrow">Contact Us</span>
        <h1>We would love to hear from you</h1>
        <p class="lead">Ask a question, share an idea, or send your resume. Our team will get back to you.</p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-layout">
        <aside class="contact-aside">
          <h2>How can we help?</h2>
          <ul>
            <li>Choose the topic closest to your enquiry so it reaches the right team.</li>
            <li>Attach your resume as a PDF or Word document, up to 5 MB.</li>
            <li>Applying for an internship? Select "Internship" as the topic.</li>
          </ul>
        </aside>

        <div class="card form-card">
          @if (status() === 'success') {
            <div class="success-panel" role="status">
              <h2>Thank you for reaching out</h2>
              <p>We have received your message and will respond as soon as we can.</p>
              <button type="button" class="btn btn-primary" (click)="sendAnother()">Send another message</button>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              @if (errorMessage()) {
                <div class="alert" role="alert">{{ errorMessage() }}</div>
              }

              <div class="form-row">
                <div class="field">
                  <label for="name">Full name <span class="required">*</span></label>
                  <input id="name" type="text" formControlName="name" autocomplete="name" />
                  @if (form.controls.name.touched && form.controls.name.hasError('required')) {
                    <small class="field-error">Please enter your name.</small>
                  }
                </div>

                <div class="field">
                  <label for="email">Email <span class="required">*</span></label>
                  <input id="email" type="email" formControlName="email" autocomplete="email" />
                  @if (form.controls.email.touched && form.controls.email.invalid) {
                    <small class="field-error">Please enter a valid email address.</small>
                  }
                </div>
              </div>

              <div class="form-row">
                <div class="field">
                  <label for="phone">Phone <span class="optional">(optional)</span></label>
                  <input id="phone" type="tel" formControlName="phone" autocomplete="tel" />
                  @if (form.controls.phone.touched && form.controls.phone.invalid) {
                    <small class="field-error">Please enter a valid phone number.</small>
                  }
                </div>

                <div class="field">
                  <label for="topic">Topic <span class="required">*</span></label>
                  <select id="topic" formControlName="topic">
                    @for (topic of topics; track topic) {
                      <option [value]="topic">{{ topic }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="field">
                <label for="message">Message <span class="required">*</span></label>
                <textarea id="message" rows="6" formControlName="message"></textarea>
                @if (form.controls.message.touched && form.controls.message.invalid) {
                  <small class="field-error">Please write a message of up to 5000 characters.</small>
                }
              </div>

              <div class="field">
                <label for="resume">Resume <span class="optional">(optional, PDF or Word, up to 5 MB)</span></label>
                <input
                  id="resume"
                  #resumeInput
                  type="file"
                  class="file-input"
                  [accept]="resumeAccept"
                  (change)="onResumeSelected($event)"
                />
                @if (resumeFile(); as file) {
                  <div class="file-chip">
                    <span>{{ file.name }}</span>
                    <button type="button" (click)="removeResume(resumeInput)" aria-label="Remove resume">Remove</button>
                  </div>
                }
                @if (resumeError()) {
                  <small class="field-error">{{ resumeError() }}</small>
                }
              </div>

              <button type="submit" class="btn btn-primary submit-btn" [disabled]="status() === 'sending'">
                {{ status() === 'sending' ? 'Sending...' : 'Send message' }}
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact-layout {
      display: grid;
      grid-template-columns: 1fr 1.6fr;
      gap: 48px;
      align-items: start;
    }

    .contact-aside h2 {
      font-size: 1.5rem;
    }

    .contact-aside ul {
      padding-left: 20px;
      color: var(--neutral-600);
    }

    .contact-aside li {
      margin-bottom: 12px;
    }

    .form-card {
      padding: 40px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 24px;
    }

    .field label {
      font-weight: 600;
      color: var(--neutral-800);
      font-size: 0.9375rem;
    }

    .required {
      color: var(--error-600);
    }

    .optional {
      font-weight: 400;
      color: var(--neutral-600);
      font-size: 0.875rem;
    }

    input,
    select,
    textarea {
      width: 100%;
      padding: 12px 14px;
      font: inherit;
      color: var(--neutral-900);
      background: var(--neutral-0);
      border: 1px solid var(--neutral-400);
      border-radius: 10px;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    input:focus,
    select:focus,
    textarea:focus {
      outline: none;
      border-color: var(--primary-600);
      box-shadow: 0 0 0 3px var(--primary-100);
    }

    textarea {
      resize: vertical;
      min-height: 140px;
    }

    .file-input {
      padding: 10px;
      font-size: 0.9375rem;
      color: var(--neutral-600);
    }

    .file-chip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--primary-50);
      border: 1px solid var(--primary-100);
      color: var(--neutral-800);
      font-size: 0.9375rem;
    }

    .file-chip span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-chip button {
      border: none;
      background: none;
      color: var(--primary-700);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      text-decoration: underline;
    }

    .field-error {
      color: var(--error-700);
      font-size: 0.875rem;
    }

    .alert {
      margin-bottom: 24px;
      padding: 14px 16px;
      border-radius: 10px;
      background: var(--error-100);
      color: var(--error-700);
      font-weight: 600;
    }

    .submit-btn {
      width: 100%;
    }

    .success-panel {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      animation: fade-in 0.5s ease both;
    }

    .success-panel p {
      margin: 0;
    }

    @media (max-width: 880px) {
      .contact-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
        gap: 0;
      }

      .form-card {
        padding: 24px;
      }
    }
  `,
})
export class ContactComponent {
  private readonly contactService = inject(ContactService);
  private readonly route = inject(ActivatedRoute);

  readonly topics = TOPICS;
  readonly resumeAccept = RESUME_ACCEPT;
  readonly status = signal<SubmitStatus>('idle');
  readonly errorMessage = signal('');
  readonly resumeFile = signal<File | null>(null);
  readonly resumeError = signal('');

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(320)],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(30), Validators.pattern(/^[0-9+\-\s()]*$/)],
    }),
    topic: new FormControl(TOPICS[0], { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(5000)],
    }),
  });

  constructor() {
    const topic = this.route.snapshot.queryParamMap.get('topic');
    if (topic && TOPICS.includes(topic)) {
      this.form.controls.topic.setValue(topic);
    }
  }

  onResumeSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.resumeError.set('');

    if (!file) {
      this.resumeFile.set(null);
      return;
    }

    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!RESUME_EXTENSIONS.includes(extension)) {
      this.rejectResume(input, 'Please upload a PDF or Word document.');
      return;
    }
    if (file.size > RESUME_MAX_BYTES) {
      this.rejectResume(input, 'Your resume must be 5 MB or smaller.');
      return;
    }

    this.resumeFile.set(file);
  }

  removeResume(input: HTMLInputElement): void {
    input.value = '';
    this.resumeFile.set(null);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    this.errorMessage.set('');
    try {
      await this.contactService.submit({ ...this.form.getRawValue(), resume: this.resumeFile() });
      this.resumeFile.set(null);
      this.form.reset();
      this.status.set('success');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      this.status.set('error');
    }
  }

  sendAnother(): void {
    this.status.set('idle');
  }

  private rejectResume(input: HTMLInputElement, message: string): void {
    input.value = '';
    this.resumeFile.set(null);
    this.resumeError.set(message);
  }
}
