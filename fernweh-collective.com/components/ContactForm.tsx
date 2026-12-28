"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Your message could not be sent.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("No connection. Your message was not sent.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label>
        Name
        <input name="name" required maxLength={120} autoComplete="name" className="field" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className="field" />
      </label>
      <label className="sm:col-span-2">
        Subject (optional)
        <input name="subject" maxLength={130} className="field" />
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea name="message" required maxLength={5000} rows={6} className="field resize-y" />
      </label>

      {/* Bots fill this in, people never see it */}
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 bg-sand px-6 py-3 font-semibold text-ink transition-colors hover:bg-bone active:bg-tan disabled:cursor-not-allowed disabled:bg-tan"
        >
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status">
          {status === "sent" && "Your message was sent. Thank you."}
          {status === "error" && `${error} You can also write to ${CONTACT_EMAIL}.`}
        </p>
      </div>
    </form>
  );
}
