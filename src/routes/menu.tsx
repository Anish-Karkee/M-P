import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { CAFE, whatsappLink } from "@/lib/cafe";
import { Reveal } from "@/components/Reveal";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: `Menu · ${CAFE.name}` },
      {
        name: "description",
        content: `Coffee, tea, pastries and brunch at ${CAFE.name}. Order now or visit us in ${CAFE.address.city}.`,
      },
      { property: "og:title", content: `Menu · ${CAFE.name}` },
      {
        property: "og:description",
        content: "Coffee, tea, pastries and brunch — small batch, fresh daily.",
      },
    ],
  }),
  component: MenuPage,
});

type Category = { id: string; name: string; slug: string; sort_order: number };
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

function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      // Fetch both in parallel — faster than awaiting them in sequence.
      const [{ data: cats }, { data: rows }] = await Promise.all([
        supabase.from("menu_categories").select("*").order("sort_order"),
        supabase.from("menu_items").select("*").eq("is_available", true).order("sort_order"),
      ]);
      if (cats) setCategories(cats);
      if (rows) setItems(rows);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <header className="mb-20 text-center">
        <p className="kicker mb-4 text-orange-500">The Menu</p>
        <h1 className="font-serif text-5xl md:text-6xl">What we're serving.</h1>
        <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
          Roasted in-house. Pastries baked fresh each morning. Tap any item to add it to your
          WhatsApp order.
        </p>
      </header>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-20">
          {categories.map((cat) => {
            const catItems = items.filter((i) => i.category_id === cat.id);
            if (catItems.length === 0) return null;
            return (
              <section key={cat.id}>
                <Reveal>
                  <h2 className="mb-10 font-serif text-3xl italic">{cat.name}</h2>
                </Reveal>
                <ul className="space-y-2">
                  {catItems.map((item, i) => (
                    <Reveal key={item.id} delay={i * 0.04}>
                      <MenuRow item={item} />
                    </Reveal>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MenuRow({ item }: { item: Item }) {
  const message = `Hi ${CAFE.name}! I'd like to order:\n\n• ${item.name} — RS. ${item.price.toFixed(2)}`;
  return (
    <li>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-baseline justify-between gap-6 rounded-md border border-transparent px-4 py-5 transition-all hover:border-border hover:bg-card"
      >
        <div className="flex-1">
          <h3 className="font-serif text-xl group-hover:text-primary">{item.name}</h3>
          {item.description && (
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
          )}
        </div>
        <span className="font-serif text-lg text-black">RS. {item.price.toFixed(2)}</span>
      </a>
    </li>
  );
}
