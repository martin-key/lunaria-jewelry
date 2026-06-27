/**
 * ============================================================================
 *  Lunaria — your editable content
 * ============================================================================
 *  This is the ONE file to change your words, photos, email and social links.
 *  You do NOT need to touch any other file for everyday updates.
 *
 *  To add a photo:
 *    1. Drop the image into the "public" folder (e.g. public/hero.jpg).
 *    2. Set the matching value below to "/hero.jpg" (keep the leading slash).
 *    Leave it as null to show a tasteful placeholder instead.
 *
 *  Your PRODUCTS (the collection) are edited in Supabase, not here.
 * ============================================================================
 */

export const siteContent = {
  brand: {
    name: "Lunaria",
    tagline: "Tiny moons and quiet stars, made by hand.",
    heroIntro:
      "Necklaces, earrings, bracelets and rings — each piece shaped, finished and packed by hand in small batches, with gentle materials that are kind to your skin.",
    // The big photo of your signature piece in the hero. e.g. "/hero.jpg"
    heroImage: "/hero.jpg" as string | null,
    // Shown on the placeholder when heroImage is null:
    heroImageCaption: "Aurelia Pendant",
  },

  story: {
    heading: "Made by hand, with care",
    paragraphs: [
      "Lunaria began at a small table by a window, with a handful of tools and a love for quiet, celestial shapes. Every necklace, earring, bracelet and ring is still made there — measured, shaped, filed and polished by hand, one at a time.",
      "I choose gentle, hypoallergenic materials so your jewelry feels as kind as it looks, and I make each piece only once it's ordered. Nothing sits in a warehouse; everything is made fresh for you and wrapped to arrive like a little gift.",
      "Because it's handmade, no two pieces are exactly alike — and that's the loveliest part.",
    ],
    signature: "— with love, Lunaria",
    // A warm lifestyle / in-the-studio photo. e.g. "/story.jpg"
    image: "/story.jpg" as string | null,
  },

  contact: {
    // Where customers can email you, shown in the footer:
    email: "hello@lunaria.example",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },

  // A few short, happy-customer quotes (example ones for now):
  testimonials: [
    {
      quote:
        "The most delicate little necklace, and it arrived wrapped so beautifully. I haven't taken it off since.",
      name: "Mara P.",
      place: "Plovdiv",
    },
    {
      quote:
        "You can feel that it's made by hand. Mine is gentle on my sensitive skin and still looks perfect months later.",
      name: "Elena V.",
      place: "Sofia",
    },
    {
      quote:
        "Ordered a pair of earrings as a gift and they were a hit. Such a personal, thoughtful little brand.",
      name: "Desi K.",
      place: "Varna",
    },
  ],
};

export type SiteContent = typeof siteContent;
