import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { CAFE } from "@/lib/cafe";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: `Sign in · ${CAFE.name}` },
      { name: "description", content: "Staff sign-in for the admin panel." },
      // Don't index this page on Google
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

function AuthPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<"email" | "password", string>>>({});
  const [submitting, setSubmitting] = useState(false);

  // Already signed in? Bounce them away.
  useEffect(() => {
    if (!loading && user) {
      void navigate({ to: "/admin" });
    }
  }, [loading, user, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as "email" | "password"] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: result.data.email,
          password: result.data.password,
          options: {
            // Where Supabase sends users after they confirm their email.
            // (We have auto-confirm on, so this rarely fires — but it's still good practice.)
            emailRedirectTo: `${window.location.origin}/admin`,
          },
        });
        if (error) throw error;
        toast.success("Account created! Signing you in…");
      } else {
        const { error } = await supabase.auth.signInWithPassword(result.data);
        if (error) throw error;
        toast.success("Welcome back.");
      }
      // The auth listener in useAuth() will pick up the new session,
      // and the useEffect above will redirect to /admin.
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      // Friendlier copy for the most common one
      toast.error(msg.includes("Invalid login credentials") ? "Wrong email or password." : msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 py-32">
      <div className="text-center">
        <p className="kicker mb-4">Staff Access</p>
        <h1 className="font-serif text-4xl">
          {mode === "signin" ? "Sign in" : "Create an account"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {mode === "signin"
            ? "Sign in to manage the menu and view messages."
            : "First time? Create an account, then ask an existing admin to grant you access."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-5 rounded-lg border border-border bg-card p-8"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <Field
          label="Email"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(v) => setForm({ ...form, email: v })}
        />
        <Field
          label="Password"
          type="password"
          value={form.password}
          error={errors.password}
          onChange={(v) => setForm({ ...form, password: v })}
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode((m) => (m === "signin" ? "signup" : "signin"));
            setErrors({});
          }}
          className="block w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {mode === "signin"
            ? "Don't have an account? Create one →"
            : "Already have an account? Sign in →"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  type = "text",
  value,
  error,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const cn = `mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${
    error ? "border-destructive" : "border-border"
  }`;
  return (
    <label className="block">
      <span className="kicker">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={cn} />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
