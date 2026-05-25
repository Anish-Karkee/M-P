import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, MailOpen, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/messages")({
  component: AdminMessagesPage,
});

type Msg = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

function AdminMessagesPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    if (data) setMessages(data);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function toggleRead(m: Msg) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: !m.is_read })
      .eq("id", m.id);
    if (error) return toast.error(error.message);
    void refresh();
  }

  async function remove(m: Msg) {
    if (!confirm(`Delete message from ${m.name}?`)) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", m.id);
    if (error) return toast.error(error.message);
    toast.success("Message deleted");
    void refresh();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card/40 p-12 text-center">
        <MailOpen className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-4 font-serif text-xl">No messages yet</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Contact form submissions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {messages.length} message{messages.length === 1 ? "" : "s"} ·{" "}
        {messages.filter((m) => !m.is_read).length} unread
      </p>
      {messages.map((m) => (
        <article
          key={m.id}
          className={`rounded-lg border p-6 transition-colors ${
            m.is_read ? "border-border bg-card/40" : "border-primary/30 bg-card"
          }`}
        >
          <header className="mb-3 flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">{m.name}</p>
              <a
                href={`mailto:${m.email}`}
                className="text-sm text-muted-foreground hover:text-primary"
              >
                {m.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {new Date(m.created_at).toLocaleString()}
              </span>
              <button
                onClick={() => toggleRead(m)}
                title={m.is_read ? "Mark as unread" : "Mark as read"}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {m.is_read ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
              </button>
              <button
                onClick={() => remove(m)}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </header>
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{m.message}</p>
        </article>
      ))}
    </div>
  );
}
