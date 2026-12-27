// ============================================================
// ReelWorks — EDIT EVERYTHING HERE
// Rename the brand, set the contact email, and adjust prices
// in this one file. The whole site updates.
// ============================================================
window.SITE_CONFIG = {
  brandName: "ReelWorks",
  tagline: "Short-form video editing for busy businesses",
  contactEmail: "getreelworks@gmail.com",
  // Optional booking link, or leave "" to hide.
  bookingUrl: "",
  turnaround: "48-hour turnaround — late = next video free",
  packages: [
    {
      name: "Single Video",
      price: 25,
      unit: "per video",
      perVideo: "$25.00 / video",
      blurb: "Try it out with one post-ready edit. Love it? Your $25 is credited toward any pack.",
      features: [
        "1 edited TikTok / Reel / Short",
        "Captions + hook + thumbnail included",
        "2 revision rounds",
        "48-hour turnaround — late = next video free",
        "First $25 credited toward any pack"
      ]
    },
    {
      name: "Starter Pack",
      price: 79,
      unit: "4 videos",
      perVideo: "$19.75 / video",
      blurb: "A month of weekly content, done for you — no subscription required.",
      features: [
        "4 edited videos",
        "Captions + hook + thumbnail included",
        "2 revision rounds each",
        "48-hour turnaround — late = next video free",
        "Posting captions included",
        "Founding-client rate locked 6 months",
        "No contract — pause or cancel anytime"
      ]
    },
    {
      name: "Growth Pack",
      price: 199,
      unit: "12 videos / month",
      perVideo: "$16.58 / video",
      blurb: "Consistent posting without filming stress — our lowest price per video.",
      popular: true,
      badge: "Best value",
      features: [
        "12 edited videos monthly",
        "Captions + hook + thumbnail included",
        "2 revision rounds each",
        "48-hour turnaround — late = next video free",
        "No contract — pause or cancel anytime",
        "First month: 13th video free",
        "Founding-client rate locked 6 months",
        "Unused videos roll over 30 days",
        "Monthly content ideas list"
      ]
    }
  ]
};
