import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/cafe-hero.jpg";
import latteImage from "@/assets/cafe-latte.jpg";
import pastryImage from "@/assets/cafe-pastry.jpg";
import pourImage from "@/assets/cafe-pour.jpg";
import { CAFE, whatsappLink } from "@/lib/cafe";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CAFE.name} · ${CAFE.tagline}` },
      {
        name: "description",
        content: `${CAFE.name} — small batch espresso, fresh pastries and slow brunches in ${CAFE.address.city}.`,
      },
      { property: "og:title", content: `${CAFE.name} · Specialty Coffee` },
      {
        property: "og:description",
        content: "Small batch espresso, fresh pastries, slow mornings.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const orderMessage = `Hi ${CAFE.name}! I'd like to place an order:\n\n`;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <motion.img
          src={heroImage}
          alt={`Inside ${CAFE.name} café`}
          width={1920}
          height={1080}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-overlay)" }} />

        <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="kicker text-black mb-6"
          >
            Specialty Coffee · Est. 2020
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl"
          >
            Small batch espresso. <br className="hidden md:block" />
            <em className="text-orange-500">Slow</em> mornings.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            {CAFE.name} is a neighbourhood café roasting single-origin beans and baking everything
            fresh, every morning.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
              style={{ boxShadow: "var(--shadow-warm)" }}
            >
              Order Now
            </a>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-6 py-3 text-sm tracking-wide backdrop-blur-sm transition-colors hover:bg-background"
            >
              View the menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="grid gap-16 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <p className="kicker mb-4 text-black">Our Story</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              A café built around one good cup at a time.
            </h2>
          </Reveal>
          <Reveal
            delay={0.15}
            className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7"
          >
            <p>
              We started {CAFE.name} in 2019 with a tiny espresso machine and a stubborn idea: every
              cup should be made with care, and every pastry should come out of the oven that
              morning.
            </p>
            <p>
              Five years later, the espresso machine is bigger and the room is warmer. The idea
              hasn't changed.
            </p>
            <Link to="/about" className="story-link inline-flex items-center gap-2 text-foreground">
              More about us <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Reveal className="mb-12 text-center">
            <p className="kicker mb-3 text-black">From the bar</p>
            <h2 className="font-serif text-4xl md:text-5xl">A few favourites.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { src: latteImage, alt: "Latte with rosetta art" },
              { src: pastryImage, alt: "Almond croissant with cold brew" },
              { src: pourImage, alt: "Barista pouring milk into espresso" },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 0.1}>
                <div className="group relative aspect-4/5 overflow-hidden rounded-md">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA QUOTE */}
      <section className="mx-auto max-w-3xl px-6 py-32 text-center">
        <Reveal>
          <p className="font-serif text-2xl italic leading-relaxed md:text-3xl">
            “The kind of café you stay in longer than you meant to.”
          </p>
          <p className="kicker mt-6 text-black">— Local Coffee Guide</p>
        </Reveal>
      </section>
    </>
  );
}
