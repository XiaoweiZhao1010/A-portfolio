"use client";

import { useState, useEffect } from "react";
import { socialLinks, contactFormFields } from "@/data/connectData";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  console.log("formState", formState);
  useEffect(() => {
    if (!submitted) return;
    const t = setTimeout(() => setSubmitted(false), 3000);
    return () => clearTimeout(t);
  }, [submitted]);

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);
    setIsSubmitting(true);
    const payload = { name: formState.name, email: formState.email, message: formState.message };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setError("Failed to send. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <header>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--foreground)]">
          Get in Touch
        </h1>
        <p className="mt-3 text-lg text-[var(--muted)]">
          Have a project in mind or just want to say hi? I&apos;d love to hear from you.
        </p>
      </header>

      <div className="mt-10 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {contactFormFields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="block text-sm font-medium text-[var(--foreground)]">
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                  placeholder={field.placeholder}
                  required
                  className="mt-2 w-full resize-none rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  value={field.name === "name" ? formState.name : formState.email}
                  onChange={(e) =>
                    setFormState((p) =>
                      field.name === "name" ? { ...p, name: e.target.value } : { ...p, email: e.target.value }
                    )
                  }
                  placeholder={field.placeholder}
                  required
                  className="mt-2 w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              )}
            </div>
          ))}
        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400">
            {error}
          </p>
        )}
        {submitted && (
          <p className="rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium text-accent">
            Thanks! Your message has been sent. I&apos;ll get back to you soon.
          </p>
        )}
        <button
          type="submit"
          className="w-full rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent/90 hover:shadow-accent/30 sm:w-auto sm:px-8 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting || submitted}
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </button>
      </form>
      </div>

      <hr className="my-12 border-[var(--card-border)]" />

      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-center text-lg font-semibold text-[var(--foreground)]">
          Or find me on
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-medium text-accent hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
