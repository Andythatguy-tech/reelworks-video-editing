// ============================================================
// ReelWorks — EDIT EVERYTHING HERE
// Andrew: rename the brand, set the real contact email, and
// adjust prices in this one file. The whole site updates.
// ============================================================
window.SITE_CONFIG = {
  brandName: "ReelWorks",
  tagline: "Short-form video editing for busy businesses",
  // TODO Andrew: replace with the real contact email (managed by an adult).
  contactEmail: "hello@example.com",
  // Optional booking link, or leave "" to hide. Kept separate from Nexus.
  bookingUrl: "",
  turnaround: "Most edits back in 2–3 days",
  packages: [
    {
      name: "Single Video",
      price: 25,
      unit: "per video",
      blurb: "Try it out with one post-ready edit.",
      features: ["1 edited TikTok / Reel / Short", "Captions + hook text", "1 revision round", "Post-ready 9:16 file"]
    },
    {
      name: "Starter Pack",
      price: 79,
      unit: "4 videos",
      blurb: "A month of weekly content, done for you.",
      popular: true,
      features: ["4 edited videos", "Captions, hooks + cover text", "1 revision round each", "Posting captions included"]
    },
    {
      name: "Growth Pack",
      price: 199,
      unit: "12 videos / month",
      blurb: "Consistent posting without filming stress.",
      features: ["12 edited videos monthly", "Captions, hooks + thumbnails", "Priority turnaround", "Monthly content ideas list"]
    }
  ]
};
