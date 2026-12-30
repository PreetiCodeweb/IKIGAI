"use client";

import { FormEvent, useState } from "react";
import { Mail, Send, Sparkles, User } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      company: String(data.get("company") ?? ""),
    };

    if (payload.name.length < 2 || !payload.email.includes("@") || payload.message.length < 10) {
      setStatus("error");
      setMessage("Please add a name, a valid email, and a message of at least 10 characters.");
      setMailto(null);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; message: string; mailto?: string };
      if (response.status === 503) {
        setStatus("unconfigured");
        setMessage(result.message);
        setMailto(result.mailto ?? null);
        return;
      }
      if (!response.ok || !result.ok) {
        setStatus("error");
        setMessage(result.message || "The message could not be sent.");
        setMailto(null);
        return;
      }
      setStatus("success");
      setMessage(result.message);
      setMailto(null);
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The message could not be sent. Please email directly.");
      setMailto(null);
    }
  }

  return (
    <form onSubmit={onSubmit} className="contact-form" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <h2>
        <Sparkles size={14} /> Send a Message
      </h2>
      <label className="contact-field" htmlFor="name">
        <User size={16} />
        <span className="sr-only">Your Name</span>
        <input id="name" name="name" required placeholder="Your Name *" autoComplete="name" />
      </label>
      <label className="contact-field" htmlFor="email">
        <Mail size={16} />
        <span className="sr-only">Your Email</span>
        <input id="email" name="email" type="email" required placeholder="Your Email *" autoComplete="email" />
      </label>
      <label className="contact-field" htmlFor="subject">
        <Sparkles size={16} />
        <span className="sr-only">Subject</span>
        <input id="subject" name="subject" placeholder="Subject" />
      </label>
      <label className="contact-field contact-field--area" htmlFor="message">
        <span className="sr-only">Your Message</span>
        <textarea id="message" name="message" required rows={5} placeholder="Your Message... ✦" />
      </label>
      <button type="submit" disabled={status === "submitting"} className="contact-send">
        <Send size={15} />
        {status === "submitting" ? "Sending…" : "Send Message"}
        <span aria-hidden="true">→</span>
      </button>
      {message ? (
        <p className="contact-form__status" role="status">
          {message}{" "}
          {mailto ? (
            <a href={mailto} className="underline">
              Open email
            </a>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}
