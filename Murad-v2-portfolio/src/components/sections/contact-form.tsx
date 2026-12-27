"use client";

import { EnvelopeSimple, PaperPlaneTilt, User } from "@phosphor-icons/react";
import { useState } from "react";

type ContactFormProps = {
  serviceId: string;
  templateId: string;
  publicKey: string;
};

export function ContactForm({ serviceId, templateId, publicKey }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        text: "Email service is not configured. Please email muradbzuneh@gmail.com directly.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          },
        }),
      });

      if (!res.ok) {
        setStatus({
          type: "error",
          text: "Failed to send message. Please try again or email muradbzuneh@gmail.com directly.",
        });
      } else {
        setStatus({
          type: "success",
          text: "Message sent successfully! I will get back to you soon.",
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please try again or email muradbzuneh@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.5rem] border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.03]"
    >
      {status && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            status.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {status.text}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Your Name
          </span>
          <div className="relative">
            <User
              size={18}
              weight="bold"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Murad Bzuneh"
              required
              disabled={submitting}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-950 outline-none transition-colors focus:border-amber-500 disabled:opacity-60 dark:border-white/10 dark:bg-[#090b10] dark:text-white dark:focus:border-amber-400"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Your Email
          </span>
          <div className="relative">
            <EnvelopeSimple
              size={18}
              weight="bold"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              disabled={submitting}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-950 outline-none transition-colors focus:border-amber-500 disabled:opacity-60 dark:border-white/10 dark:bg-[#090b10] dark:text-white dark:focus:border-amber-400"
            />
          </div>
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
          Message
        </span>
        <textarea
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project, timeline, or question..."
          required
          disabled={submitting}
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-950 outline-none transition-colors focus:border-amber-500 disabled:opacity-60 dark:border-white/10 dark:bg-[#090b10] dark:text-white dark:focus:border-amber-400"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60 dark:bg-white dark:text-slate-950"
      >
        <PaperPlaneTilt size={17} weight="bold" className={submitting ? "animate-pulse" : ""} />
        {submitting ? "Sending message..." : "Send message"}
      </button>
    </form>
  );
}
