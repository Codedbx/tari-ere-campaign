/*
  Single source of truth for campaign facts shown in the UI.
  Empty strings auto-hide their UI (never render a blank).
  Items marked [CONFIRM] must be verified per docs/02 before launch.
*/

export const campaign = {
  candidate: {
    fullName: "Barr. Tari-ere Joyce Gita",
    brandName: "Tari-ere J.K Gita",
    shortName: "Tari-ere",
    monogram: "TJK",
    // [CONFIRM] current government title — flyer reference may be outdated (docs/02).
    // Leave empty until confirmed; UI hides it automatically.
    currentTitle: "",
  },

  race: {
    seat: "Bayelsa State House of Assembly",
    constituency: "Ekeremor Constituency 1",
    party: "All Progressives Congress (APC)",
    year: "2027",
    electionDateLabel: "Saturday, 6 February 2027",
  },

  slogans: {
    primary: "Our turn. Our voice. Our Tari-ere.",
    movement: "The paddle passes on.",
    action: "Your card is your paddle.",
  },

  // Replace with the live domain before launch (docs/10 has naming suggestions).
  siteUrl: "https://example.com",

  contact: {
    email: "", // [CONFIRM]
    // International format, digits only, e.g. "2348012345678" — enables click-to-chat. [CONFIRM]
    whatsapp: "",
    officeAddress: "", // [CONFIRM]
  },

  socials: {
    facebook: "",
    instagram: "", // [CONFIRM ownership of @iamtarieregita before linking]
    x: "",
    youtube: "",
  },
} as const;

export const socialLinks = (
  [
    ["Facebook", campaign.socials.facebook],
    ["Instagram", campaign.socials.instagram],
    ["X", campaign.socials.x],
    ["YouTube", campaign.socials.youtube],
  ] as const
).filter(([, url]) => url.length > 0);

export const whatsappChatUrl = campaign.contact.whatsapp
  ? `https://wa.me/${campaign.contact.whatsapp}`
  : "";
