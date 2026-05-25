import { createFileRoute } from "@tanstack/react-router";
import { CAFE } from "@/lib/cafe";
import { Reveal } from "@/components/Reveal";
import pourImage from "@/assets/cafe-pour.jpg";
import heroImage from "@/assets/cafe-about1.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About · ${CAFE.name}` },
      {
        name: "description",
        content: `The story behind ${CAFE.name} — a small specialty café in ${CAFE.address.city} built on careful coffee and warm hospitality.`,
      },
      { property: "og:title", content: `About · ${CAFE.name}` },
      {
        property: "og:description",
        content: "A small specialty café built on careful coffee and warm hospitality.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="kicker mb-4 text-black">Our Story</p>
        <h1 className="max-w-3xl font-serif text-5xl md:text-6xl">
          A neighbourhood café, made slowly.
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-12 md:grid-cols-2 md:items-start">
        <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            {CAFE.name} opened in 2020 with a single espresso machine, three stools, and a stubborn
            idea: every cup should be made with care, and every pastry should come out of the oven
            that morning.
          </p>
          <p>
            We roast our own beans in small batches, source dairy and produce from local farms, and
            bake everything you see in the case.
          </p>
          <p>The room is small on purpose. We'd rather know your name than triple our seats.</p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="overflow-hidden rounded-lg">
            <img
              src={pourImage}
              alt="Barista pouring milk into espresso"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-4/5 w-full object-cover"
            />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={heroImage}
              alt={`Inside ${CAFE.name}`}
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-4/5 w-full object-cover rounded-2xl"
            />
          </div>

          {/* Text */}
          <div className="space-y-6">
            <p className="kicker text-black">Our Space</p>

            <h2 className="text-4xl font-serif">A calm place to slow down</h2>

            <p className="text-muted-foreground leading-7">
              Monk & Punk is designed to feel warm, minimal, and peaceful. Every corner is built for
              comfort, creativity, and connection.
            </p>

            <p className="text-muted-foreground leading-7">
              From morning coffee to late-night conversations, the space adapts to your rhythm.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-20 grid gap-8 border-t border-border pt-12 md:grid-cols-3">
          <div>
            <p className="kicker text-black">Roasted</p>
            <p className="mt-2 font-serif text-xl">In-house, weekly</p>
          </div>
          <div>
            <p className="kicker text-black">Baked</p>
            <p className="mt-2 font-serif text-xl">Every morning</p>
          </div>
          <div>
            <p className="kicker text-black">Sourced</p>
            <p className="mt-2 font-serif text-xl">From local farms</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
