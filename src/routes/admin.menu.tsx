import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/menu")({
  component: AdminMenuPage,
});

type Category = { id: string; name: string };
type Item = {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  sort_order: number;
};

const itemSchema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  price: z.coerce.number().min(0, "Must be 0 or more").max(9999),
  category_id: z.string().uuid("Pick a category"),
  image_url: z.string().trim().url("Must be a valid URL").max(500).optional().or(z.literal("")),
  sort_order: z.coerce.number().int().min(0).max(9999),
});

type EditingItem = Partial<Item> & { id?: string };

function AdminMenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EditingItem | null>(null);

  async function refresh() {
    const [{ data: cats }, { data: rows }] = await Promise.all([
      supabase.from("menu_categories").select("id, name").order("sort_order"),
      supabase.from("menu_items").select("*").order("sort_order"),
    ]);
    if (cats) setCategories(cats);
    if (rows) setItems(rows);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function toggleAvailable(item: Item) {
    const { error } = await supabase
      .from("menu_items")
      .update({ is_available: !item.is_available })
      .eq("id", item.id);
    if (error) return toast.error(error.message);
    void refresh();
  }

  async function deleteItem(item: Item) {
    if (!confirm(`Delete "${item.name}"? This can't be undone.`)) return;
    const { error } = await supabase.from("menu_items").delete().eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Item deleted");
    void refresh();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{items.length} items</p>
        <button
          onClick={() =>
            setEditing({
              name: "",
              description: "",
              price: 0,
              category_id: categories[0]?.id ?? "",
              image_url: "",
              is_available: true,
              sort_order: 0,
            })
          }
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> New item
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium">{item.name}</p>
                  {item.description && (
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {categories.find((c) => c.id === item.category_id)?.name ?? "—"}
                </td>
                <td className="px-4 py-3">${item.price.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleAvailable(item)}
                    title={item.is_available ? "Hide from menu" : "Show on menu"}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${
                      item.is_available
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.is_available ? (
                      <Eye className="h-3 w-3" />
                    ) : (
                      <EyeOff className="h-3 w-3" />
                    )}
                    {item.is_available ? "Visible" : "Hidden"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setEditing(item)}
                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteItem(item)}
                    className="ml-1 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <ItemDialog
          item={editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            void refresh();
          }}
        />
      )}
    </div>
  );
}

function ItemDialog({
  item,
  categories,
  onClose,
  onSaved,
}: {
  item: EditingItem;
  categories: Category[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState({
    name: item.name ?? "",
    description: item.description ?? "",
    price: String(item.price ?? ""),
    category_id: item.category_id ?? "",
    image_url: item.image_url ?? "",
    sort_order: String(item.sort_order ?? 0),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setErrors({});
    const parsed = itemSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as string] = issue.message;
      setErrors(next);
      return;
    }

    setSaving(true);
    const payload = {
      name: parsed.data.name,
      description: parsed.data.description || null,
      price: parsed.data.price,
      category_id: parsed.data.category_id,
      image_url: parsed.data.image_url || null,
      sort_order: parsed.data.sort_order,
    };

    const op = item.id
      ? supabase.from("menu_items").update(payload).eq("id", item.id)
      : supabase.from("menu_items").insert(payload);

    const { error } = await op;
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success(item.id ? "Item updated" : "Item created");
    onSaved();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-border bg-card p-8 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-6 font-serif text-2xl">{item.id ? "Edit item" : "New item"}</h2>
        <div className="space-y-4">
          <DField
            label="Name"
            value={form.name}
            error={errors.name}
            onChange={(v) => setForm({ ...form, name: v })}
          />
          <DField
            label="Description"
            textarea
            value={form.description}
            error={errors.description}
            onChange={(v) => setForm({ ...form, description: v })}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <DField
              label="Price"
              value={form.price}
              error={errors.price}
              onChange={(v) => setForm({ ...form, price: v })}
            />
            <DField
              label="Sort order"
              value={form.sort_order}
              error={errors.sort_order}
              onChange={(v) => setForm({ ...form, sort_order: v })}
            />
          </div>
          <label className="block">
            <span className="kicker">Category</span>
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              className={`mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none ${
                errors.category_id ? "border-destructive" : "border-border"
              }`}
            >
              <option value="">Pick a category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.category_id && (
              <span className="mt-1 block text-xs text-destructive">{errors.category_id}</span>
            )}
          </label>
          <DField
            label="Image URL (optional)"
            value={form.image_url}
            error={errors.image_url}
            onChange={(v) => setForm({ ...form, image_url: v })}
          />
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-full border border-border bg-background px-5 py-2.5 text-sm transition-colors hover:bg-muted"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

function DField({
  label,
  value,
  error,
  textarea,
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  textarea?: boolean;
  onChange: (v: string) => void;
}) {
  const cn = `mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${
    error ? "border-destructive" : "border-border"
  }`;
  return (
    <label className="block">
      <span className="kicker">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn}
        />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={cn} />
      )}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
