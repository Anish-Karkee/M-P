import { Link } from "@tanstack/react-router";
import { CAFE } from "@/lib/cafe";

const instagramLink = "https://www.instagram.com/monkandpunkchyafe/";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-serif text-2xl">{CAFE.name}</h3>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{CAFE.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="kicker mb-3 text-black">Visit</p>
          <p>{CAFE.address.street}</p>
          <p className="text-muted-foreground">{CAFE.address.city}</p>
          <div className="mt-4 space-y-1 text-muted-foreground">
            {CAFE.hours.map((h) => (
              <p key={h.days}>
                <span className="text-foreground">{h.days}</span> · {h.time}
              </p>
            ))}
          </div>
        </div>
        <div className="text-sm">
          <p className="kicker mb-3 text-black">Contact</p>
          <p>{CAFE.displayPhone}</p>
          <p className="text-muted-foreground">{CAFE.email}</p>
          <a
            href={instagramLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-primary underline-offset-4 hover:underline"
          >
            Follow us on Instagram →
          </a>
          <Link
            to="/contact"
            className="mt-2 inline-block text-primary underline-offset-4 hover:underline"
          >
            Send a message →
          </Link>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {CAFE.name}. All rights reserved.
      </div>
    </footer>
  );
}
