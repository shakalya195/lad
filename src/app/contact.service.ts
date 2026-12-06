import { Injectable } from '@angular/core';
import { supabase } from './supabase.client';

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_ACCEPT = '.pdf,.doc,.docx';

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  resume: File | null;
}

const RESUME_BUCKET = 'resumes';
const CONTACT_ENDPOINT = 'api/send-contact.php';
const SEND_FAILED_MESSAGE = 'We could not send your message. Please try again.';

@Injectable({ providedIn: 'root' })
export class ContactService {
  async submit(payload: ContactPayload): Promise<void> {
    const resumePath = payload.resume ? await this.uploadResume(payload.resume) : null;

    const { error } = await supabase.from('contact_submissions').insert({
      name: payload.name,
      email: payload.email,
      phone: payload.phone || null,
      topic: payload.topic,
      message: payload.message,
      resume_path: resumePath,
    });
    if (error) {
      throw new Error(SEND_FAILED_MESSAGE);
    }

    await this.sendEmail(payload);
  }

  private async uploadResume(file: File): Promise<string> {
    const safeName = file.name.replace(/[^A-Za-z0-9._-]/g, '_');
    const path = `${crypto.randomUUID()}/${safeName}`;

    const { error } = await supabase.storage.from(RESUME_BUCKET).upload(path, file, {
      contentType: file.type,
    });
    if (error) {
      throw new Error('Your resume could not be uploaded. Please try again.');
    }
    return path;
  }

  private async sendEmail(payload: ContactPayload): Promise<void> {
    const body = new FormData();
    body.append('name', payload.name);
    body.append('email', payload.email);
    body.append('phone', payload.phone);
    body.append('topic', payload.topic);
    body.append('message', payload.message);
    if (payload.resume) {
      body.append('resume', payload.resume, payload.resume.name);
    }

    let response: Response;
    try {
      response = await fetch(CONTACT_ENDPOINT, { method: 'POST', body });
    } catch {
      throw new Error(SEND_FAILED_MESSAGE);
    }

    const data: unknown = await response.json().catch(() => null);
    const succeeded =
      response.ok && typeof data === 'object' && data !== null && (data as { ok?: unknown }).ok === true;
    if (!succeeded) {
      const serverError = (data as { error?: unknown } | null)?.error;
      throw new Error(typeof serverError === 'string' ? serverError : SEND_FAILED_MESSAGE);
    }
  }
}
