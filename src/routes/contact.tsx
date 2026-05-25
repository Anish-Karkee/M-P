import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { CAFE, whatsappLink } from "@/lib/cafe";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact · ${CAFE.name}` },
      {
        name: "description",
        content: `Get in touch with ${CAFE.name} in ${CAFE.address.city}. Say hello, book a private event, or send us a note.`,
      },
      { property: "og:title", content: `Contact · ${CAFE.name}` },
      {
        property: "og:description",
        content: `Get in touch with ${CAFE.name} — say hello, book an event, or send us a note.`,
      },
    ],
  }),
  component: ContactPage,
});

// Validation schema — runs client-side AND mirrors the DB CHECK constraints.
const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Max 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Message can't be empty").max(2000, "Max 2000 characters"),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof typeof form;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("contact_messages").insert(result.data);
    setSubmitting(false);

    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    toast.success("Thanks! We'll be in touch soon.");
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
      {/* Left — info */}
      <Reveal>
        <p className="kicker mb-4 text-black">Get in touch</p>
        <h1 className="font-serif text-5xl">Say hello.</h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          Questions, private events, wholesale beans, or just a kind word — we'd love to hear from
          you.
        </p>

        <dl className="mt-12 space-y-6 text-sm">
          <div>
            <dt className="kicker text-black">Visit</dt>
            <dd className="mt-2">{CAFE.address.street}</dd>
            <dd className="text-muted-foreground">{CAFE.address.city}</dd>
          </div>
          <div>
            <dt className="kicker text-black">Hours</dt>
            <dd className="mt-2 space-y-1">
              {CAFE.hours.map((h) => (
                <div key={h.days}>
                  <span className="text-foreground">{h.days}</span>
                  <span className="text-muted-foreground"> · {h.time}</span>
                </div>
              ))}
            </dd>
          </div>
          <div>
            <dt className="kicker text-black">Reach us</dt>
            <dd className="mt-2">
              <a href={`tel:${CAFE.whatsappNumber}`} className="hover:text-primary">
                {CAFE.displayPhone}
              </a>
            </dd>
            <dd className="text-muted-foreground">{CAFE.email}</dd>
          </div>
        </dl>

        <a
          href={whatsappLink(`Hi ${CAFE.name}! `)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm transition-colors hover:bg-secondary"
        >
          Book Your Table →
        </a>
      </Reveal>

      {/* Right — form */}
      <Reveal delay={0.15}>
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-border bg-card p-8 md:p-10"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          {submitted ? (
            <div className="py-12 text-center">
              <p className="font-serif text-3xl">Thank you.</p>
              <p className="mt-3 text-sm text-muted-foreground">We'll be in touch shortly.</p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-primary underline-offset-4 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <Field
                label="Name"
                name="name"
                value={form.name}
                error={errors.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                error={errors.email}
                onChange={(v) => setForm({ ...form, email: v })}
              />
              <Field
                label="Message"
                name="message"
                textarea
                value={form.message}
                error={errors.message}
                onChange={(v) => setForm({ ...form, message: v })}
              />
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "Sending…" : "Send message"}
              </button>
            </div>
          )}
        </form>
      </Reveal>
    </div>
  );
}

/** Tiny, accessible field component used by the contact form. */
function Field({
  label,
  name,
  type = "text",
  textarea,
  value,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const className = `mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${
    error ? "border-destructive" : "border-border"
  }`;
  return (
    <label className="block">
      <span className="kicker text-black">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
