/**
 * Single source of truth for café branding.
 * Change these three constants to rebrand for a new client.
 */
export const CAFE = {
  name: "Monk & Punk",
  tagline: "Specialty coffee, baked goods, slow mornings.",
  // Phone number for WhatsApp Order Now + Contact page.
  // Use international format WITHOUT the leading "+" or spaces for wa.me links.
  whatsappNumber: "9779812377759",
  displayPhone: "+977 981 237 7759",
  email: "hello@monkandpunk.cafe",
  address: {
    street: "Sangit chowck, Itahari-6",
    city: "Itahari, Nepal",
  },
  hours: [
    { days: "Mon – Fri", time: "07:00 – 19:00" },
    { days: "Sat – Sun", time: "08:00 – 20:00" },
  ],
} as const;

/**
 * Build a wa.me deep link with a pre-filled message.
 * Example output: https://wa.me/9779812377759?text=Hi%20Monk%20%26%20Punk...
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${CAFE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
