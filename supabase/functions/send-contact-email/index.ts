import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const TO_EMAIL = "admin@ladfoundation.in";
const BCC_EMAIL = "shakalya195@gmail.com";
const RESUME_EXTENSIONS = ["pdf", "doc", "docx"];
const RESUME_MAX_BYTES = 5 * 1024 * 1024;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmail(body: {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  resumeName?: string;
}): { subject: string; html: string; text: string } {
  const subject = `[LAD Foundation] ${body.topic} - ${body.name}`;
  const rows = [
    ["Name", body.name],
    ["Email", body.email],
    ["Phone", body.phone || "-"],
    ["Topic", body.topic],
    ["Resume", body.resumeName || "Not attached"],
  ];
  const html = `
    <h2>New contact form submission</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <h3>Message</h3>
    <p style="white-space:pre-wrap">${escapeHtml(body.message)}</p>
  `;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nMessage:\n" + body.message;
  return { subject, html, text };
}

interface ResendAttachment {
  filename: string;
  content: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const contentType = req.headers.get("content-type") ?? "";
    let fields: Record<string, string>;
    let resume: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      fields = {};
      for (const key of ["name", "email", "phone", "topic", "message"]) {
        const value = form.get(key);
        if (typeof value === "string") fields[key] = value;
      }
      const file = form.get("resume");
      if (file instanceof File && file.size > 0) resume = file;
    } else {
      fields = await req.json();
    }

    const name = (fields.name ?? "").trim();
    const email = (fields.email ?? "").trim();
    const phone = (fields.phone ?? "").trim();
    const topic = (fields.topic ?? "").trim();
    const message = (fields.message ?? "").trim();

    if (!name || name.length > 200) {
      return new Response(JSON.stringify({ error: "Please provide your name." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 320) {
      return new Response(JSON.stringify({ error: "Please provide a valid email address." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!topic || topic.length > 100) {
      return new Response(JSON.stringify({ error: "Please choose a topic." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!message || message.length > 5000) {
      return new Response(JSON.stringify({ error: "Please write a message of up to 5000 characters." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (phone && (phone.length > 30 || !/^[0-9+\-\s()]*$/.test(phone))) {
      return new Response(JSON.stringify({ error: "Please provide a valid phone number." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let attachment: ResendAttachment | undefined;
    if (resume) {
      const extension = resume.name.split(".").pop()?.toLowerCase() ?? "";
      if (!RESUME_EXTENSIONS.includes(extension) || resume.size > RESUME_MAX_BYTES) {
        return new Response(JSON.stringify({ error: "Resume must be a PDF or Word document up to 5 MB." }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const bytes = new Uint8Array(await resume.arrayBuffer());
      let binary = "";
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
      }
      attachment = { filename: resume.name, content: btoa(binary) };
    }

    const { subject, html, text } = buildEmail({ name, email, phone, topic, message, resumeName: resume?.name });

    const payload: Record<string, unknown> = {
      from: "LAD Foundation <onboarding@resend.dev>",
      to: [TO_EMAIL],
      bcc: [BCC_EMAIL],
      reply_to: email,
      subject,
      html,
      text,
    };
    if (attachment) payload.attachments = [attachment];

    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!resendKey) {
      return new Response(JSON.stringify({ error: "Email service is not configured yet." }), {
        status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text();
      console.error("Resend error:", resendRes.status, detail);
      return new Response(JSON.stringify({ error: "The email could not be sent. Please try again later." }), {
        status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("send-contact-email error:", err);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
