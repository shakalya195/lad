import { Injectable } from '@angular/core';

export const RESUME_ACCEPT = '.pdf,.doc,.docx';
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  resume: File | null;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  async submit(submission: ContactSubmission): Promise<void> {
    const baseUrl = import.meta.env['VITE_SUPABASE_URL'] as string | undefined;
    const anonKey = import.meta.env['VITE_SUPABASE_ANON_KEY'] as string | undefined;
    if (!baseUrl || !anonKey) {
      throw new Error('The contact form is not connected yet. Please try again later.');
    }

    const data = new FormData();
    data.set('name', submission.name);
    data.set('email', submission.email);
    data.set('phone', submission.phone);
    data.set('topic', submission.topic);
    data.set('message', submission.message);
    if (submission.resume) {
      data.set('resume', submission.resume);
    }

    let response: Response;
    try {
      response = await fetch(`${baseUrl}/functions/v1/send-contact-email`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${anonKey}` },
        body: data,
      });
    } catch {
      throw new Error('We could not reach the server. Please check your connection and try again.');
    }

    if (!response.ok) {
      let message = 'Something went wrong. Please try again.';
      try {
        const body = await response.json();
        if (body && typeof body.error === 'string' && body.error.length > 0) {
          message = body.error;
        }
      } catch {
        // keep the default message
      }
      throw new Error(message);
    }
  }
}
