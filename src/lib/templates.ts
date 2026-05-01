/**
 * Pre-made QR Templates.
 * Each template is an SVG string with a {{QR}} marker that gets replaced with
 * the QR code as a base64 data URL, and {{LABEL}} for the call-to-action text.
 *
 * The QR area is positioned by `qrBox` { x, y, size } in the template's viewBox.
 */

export interface Template {
  id: string;
  name: string;
  category: "Modern" | "Classic" | "Business" | "Food & Drink" | "Events" | "Social" | "Minimal" | "Celebration";
  premium?: boolean;
  /** Background color for thumbnail */
  thumbBg?: string;
  /** Returns the SVG as string. {{QR}} placeholder must appear once. */
  render: (opts: { label?: string; primary?: string; secondary?: string }) => string;
}

const fonts =
  'font-family="Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"';

/* =========================================================
   TEMPLATE 1 — Restaurant Menu (inspired by example.svg)
   Yellow rounded border with red ribbon scroll on top
   ========================================================= */
const restaurantMenu: Template = {
  id: "restaurant-menu",
  name: "Restaurant Menu",
  category: "Food & Drink",
  premium: true,
  thumbBg: "#fff7e3",
  render: ({ label = "SCAN OUR MENU", primary = "#d12519", secondary = "#f2cf6b" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="rmRed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="#a01a10"/>
    </linearGradient>
  </defs>
  <!-- soft cream background -->
  <rect width="600" height="720" rx="24" fill="#fffdf6"/>
  <!-- yellow rounded border -->
  <rect x="32" y="84" width="536" height="600" rx="40" fill="none" stroke="${secondary}" stroke-width="14"/>
  <!-- top ribbon scroll -->
  <path d="M120 60 Q300 20 480 60 L460 124 Q300 96 140 124 Z" fill="url(#rmRed)"/>
  <path d="M100 64 L120 60 L140 124 L120 130 Z" fill="${primary}" opacity="0.7"/>
  <path d="M500 64 L480 60 L460 124 L480 130 Z" fill="${primary}" opacity="0.7"/>
  <text x="300" y="100" text-anchor="middle" ${fonts} font-size="26" font-weight="800" fill="#fff" letter-spacing="2">MENU</text>
  <!-- decorative fork & knife icons -->
  <g transform="translate(70 360)" fill="${secondary}">
    <rect x="-3" y="-50" width="6" height="100" rx="2"/>
    <rect x="-12" y="-50" width="3" height="32"/>
    <rect x="-3" y="-50" width="3" height="32"/>
    <rect x="6" y="-50" width="3" height="32"/>
  </g>
  <g transform="translate(530 360)" fill="${secondary}">
    <rect x="-3" y="-50" width="6" height="100" rx="2"/>
    <ellipse cx="0" cy="-30" rx="14" ry="22" fill="none" stroke="${secondary}" stroke-width="4"/>
  </g>
  <!-- QR area -->
  <rect x="120" y="200" width="360" height="360" rx="18" fill="#fff"/>
  <image href="{{QR}}" x="120" y="200" width="360" height="360"/>
  <!-- bottom call to action -->
  <rect x="80" y="600" width="440" height="60" rx="30" fill="${primary}"/>
  <text x="300" y="638" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="#fff" letter-spacing="3">${label}</text>
  <!-- corner stars -->
  <g fill="${secondary}">
    <circle cx="60" cy="180" r="6"/>
    <circle cx="540" cy="180" r="6"/>
    <circle cx="60" cy="580" r="6"/>
    <circle cx="540" cy="580" r="6"/>
  </g>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 2 — Modern Card
   ========================================================= */
const modernCard: Template = {
  id: "modern-card",
  name: "Modern Card",
  category: "Modern",
  thumbBg: "#f6f3ff",
  render: ({ label = "SCAN ME", primary = "#6C5CE7" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="mcGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="#fd79a8"/>
    </linearGradient>
    <filter id="mcShadow"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-opacity="0.12"/></filter>
  </defs>
  <rect width="600" height="720" rx="32" fill="#ffffff" filter="url(#mcShadow)"/>
  <rect width="600" height="180" rx="32" fill="url(#mcGrad)"/>
  <rect y="120" width="600" height="60" fill="url(#mcGrad)"/>
  <text x="300" y="110" text-anchor="middle" ${fonts} font-size="34" font-weight="800" fill="#fff">${label}</text>
  <rect x="120" y="220" width="360" height="360" rx="20" fill="#fff" stroke="#eee" stroke-width="2"/>
  <image href="{{QR}}" x="120" y="220" width="360" height="360"/>
  <text x="300" y="640" text-anchor="middle" ${fonts} font-size="18" font-weight="600" fill="#666">Scan with your phone camera</text>
  <circle cx="300" cy="680" r="6" fill="${primary}"/>
  <circle cx="280" cy="680" r="4" fill="${primary}" opacity="0.5"/>
  <circle cx="320" cy="680" r="4" fill="${primary}" opacity="0.5"/>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 3 — Minimal Border
   ========================================================= */
const minimalBorder: Template = {
  id: "minimal-border",
  name: "Minimal Border",
  category: "Minimal",
  thumbBg: "#fafafa",
  render: ({ label = "SCAN ME", primary = "#111111" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 680" width="600" height="680">
  <rect width="600" height="680" rx="20" fill="#ffffff"/>
  <rect x="20" y="20" width="560" height="640" rx="14" fill="none" stroke="${primary}" stroke-width="4"/>
  <rect x="120" y="100" width="360" height="360" rx="8" fill="#fff"/>
  <image href="{{QR}}" x="120" y="100" width="360" height="360"/>
  <line x1="80" y1="520" x2="520" y2="520" stroke="${primary}" stroke-width="2"/>
  <text x="300" y="580" text-anchor="middle" ${fonts} font-size="32" font-weight="800" fill="${primary}" letter-spacing="6">${label}</text>
  <text x="300" y="615" text-anchor="middle" ${fonts} font-size="13" font-weight="500" fill="#888" letter-spacing="3">POINT YOUR CAMERA HERE</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 4 — Speech Bubble
   ========================================================= */
const speechBubble: Template = {
  id: "speech-bubble",
  name: "Speech Bubble",
  category: "Modern",
  thumbBg: "#eef2ff",
  render: ({ label = "SCAN ME", primary = "#3b82f6" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <path d="M40 40 L560 40 Q584 40 584 64 L584 600 Q584 624 560 624 L350 624 L300 700 L250 624 L40 624 Q16 624 16 600 L16 64 Q16 40 40 40 Z" fill="${primary}"/>
  <rect x="48" y="72" width="504" height="520" rx="14" fill="#fff"/>
  <rect x="120" y="120" width="360" height="360" rx="10" fill="#fff"/>
  <image href="{{QR}}" x="120" y="120" width="360" height="360"/>
  <rect x="48" y="510" width="504" height="82" fill="${primary}"/>
  <rect x="48" y="510" width="504" height="82" rx="0"/>
  <text x="300" y="562" text-anchor="middle" ${fonts} font-size="28" font-weight="800" fill="#fff" letter-spacing="4">${label}</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 5 — Polaroid
   ========================================================= */
const polaroid: Template = {
  id: "polaroid",
  name: "Polaroid",
  category: "Classic",
  thumbBg: "#fafaf7",
  render: ({ label = "Scan Me!", primary = "#2d3436" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 700" width="560" height="700">
  <defs><filter id="pShadow"><feDropShadow dx="4" dy="8" stdDeviation="10" flood-opacity="0.15"/></filter></defs>
  <rect width="560" height="700" rx="6" fill="#ffffff" filter="url(#pShadow)" transform="rotate(-1.5 280 350)"/>
  <g transform="rotate(-1.5 280 350)">
    <rect x="60" y="60" width="440" height="440" fill="#f5f5f5"/>
    <image href="{{QR}}" x="80" y="80" width="400" height="400"/>
    <text x="280" y="600" text-anchor="middle" font-family="'Caveat', 'Brush Script MT', cursive" font-size="48" font-weight="700" fill="${primary}">${label}</text>
  </g>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 6 — Coffee Shop
   ========================================================= */
const coffeeShop: Template = {
  id: "coffee-shop",
  name: "Coffee Shop",
  category: "Food & Drink",
  premium: true,
  thumbBg: "#3d2817",
  render: ({ label = "ORDER ONLINE", primary = "#3d2817", secondary = "#d4a574" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <rect width="600" height="760" rx="24" fill="${primary}"/>
  <!-- coffee stains -->
  <circle cx="80" cy="80" r="40" fill="${secondary}" opacity="0.15"/>
  <circle cx="540" cy="120" r="30" fill="${secondary}" opacity="0.15"/>
  <circle cx="60" cy="680" r="50" fill="${secondary}" opacity="0.1"/>
  <!-- coffee cup icon -->
  <g transform="translate(300 100)" fill="${secondary}">
    <path d="M-30 -20 L30 -20 L26 30 Q26 38 18 38 L-18 38 Q-26 38 -26 30 Z"/>
    <path d="M30 -10 Q44 -10 44 4 Q44 18 30 18" fill="none" stroke="${secondary}" stroke-width="4"/>
    <path d="M-12 -36 Q-12 -42 -8 -46" stroke="${secondary}" stroke-width="3" fill="none"/>
    <path d="M0 -36 Q0 -42 4 -46" stroke="${secondary}" stroke-width="3" fill="none"/>
    <path d="M12 -36 Q12 -42 16 -46" stroke="${secondary}" stroke-width="3" fill="none"/>
  </g>
  <text x="300" y="180" text-anchor="middle" ${fonts} font-size="22" font-weight="700" fill="${secondary}" letter-spacing="6">CAFÉ</text>
  <rect x="120" y="220" width="360" height="360" rx="16" fill="#fff"/>
  <image href="{{QR}}" x="120" y="220" width="360" height="360"/>
  <line x1="160" y1="620" x2="440" y2="620" stroke="${secondary}" stroke-width="2"/>
  <text x="300" y="668" text-anchor="middle" ${fonts} font-size="26" font-weight="800" fill="${secondary}" letter-spacing="4">${label}</text>
  <text x="300" y="700" text-anchor="middle" ${fonts} font-size="12" font-weight="500" fill="#fff" opacity="0.6" letter-spacing="2">SCAN TO BROWSE OUR MENU</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 7 — Event Ticket
   ========================================================= */
const eventTicket: Template = {
  id: "event-ticket",
  name: "Event Ticket",
  category: "Events",
  thumbBg: "#0f172a",
  render: ({ label = "ADMIT ONE", primary = "#0f172a", secondary = "#fbbf24" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 480" width="760" height="480">
  <defs>
    <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1" fill="${secondary}" opacity="0.3"/>
    </pattern>
  </defs>
  <path d="M20 40 L740 40 L740 200 Q720 220 740 240 L740 440 L20 440 L20 240 Q40 220 20 200 Z" fill="${primary}"/>
  <rect x="20" y="40" width="720" height="400" fill="url(#dots)"/>
  <line x1="500" y1="40" x2="500" y2="440" stroke="${secondary}" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- left side -->
  <text x="60" y="100" ${fonts} font-size="14" font-weight="700" fill="${secondary}" letter-spacing="4">EVENT TICKET</text>
  <text x="60" y="170" ${fonts} font-size="40" font-weight="900" fill="#fff">${label}</text>
  <text x="60" y="220" ${fonts} font-size="14" font-weight="500" fill="#fff" opacity="0.7">DATE • TIME • VENUE</text>
  <rect x="60" y="280" width="200" height="50" rx="8" fill="${secondary}"/>
  <text x="160" y="312" text-anchor="middle" ${fonts} font-size="18" font-weight="800" fill="${primary}" letter-spacing="2">SCAN TO ENTER</text>
  <text x="60" y="400" ${fonts} font-size="11" font-weight="500" fill="#fff" opacity="0.5" letter-spacing="3">NON-TRANSFERABLE • SHOW AT GATE</text>
  <!-- right side QR -->
  <rect x="540" y="120" width="160" height="160" rx="10" fill="#fff"/>
  <image href="{{QR}}" x="540" y="120" width="160" height="160"/>
  <text x="620" y="320" text-anchor="middle" ${fonts} font-size="11" font-weight="700" fill="${secondary}" letter-spacing="3">TICKET ID</text>
  <text x="620" y="345" text-anchor="middle" ${fonts} font-size="14" font-weight="800" fill="#fff" letter-spacing="2">#QR-2026</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 8 — Social Card (Instagram-style)
   ========================================================= */
const socialCard: Template = {
  id: "social-card",
  name: "Social Profile",
  category: "Social",
  thumbBg: "#fce7f3",
  render: ({ label = "FOLLOW ME", primary = "#e1306c" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="igGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdcb6e"/>
      <stop offset="40%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="#833ab4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="32" fill="url(#igGrad)"/>
  <rect x="24" y="24" width="552" height="672" rx="24" fill="#fff"/>
  <!-- IG-like header -->
  <circle cx="300" cy="120" r="56" fill="none" stroke="url(#igGrad)" stroke-width="6"/>
  <circle cx="300" cy="120" r="44" fill="#fff" stroke="#fff" stroke-width="4"/>
  <text x="300" y="132" text-anchor="middle" ${fonts} font-size="40" font-weight="800" fill="${primary}">@</text>
  <rect x="120" y="220" width="360" height="360" rx="14" fill="#fff" stroke="#f5f5f5" stroke-width="2"/>
  <image href="{{QR}}" x="120" y="220" width="360" height="360"/>
  <text x="300" y="640" text-anchor="middle" ${fonts} font-size="28" font-weight="800" fill="${primary}" letter-spacing="3">${label}</text>
  <text x="300" y="670" text-anchor="middle" ${fonts} font-size="13" font-weight="500" fill="#999" letter-spacing="2">SCAN WITH CAMERA</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 9 — Business Card
   ========================================================= */
const businessCard: Template = {
  id: "business-card",
  name: "Business Card",
  category: "Business",
  thumbBg: "#1e293b",
  render: ({ label = "CONNECT WITH ME", primary = "#1e293b", secondary = "#0ea5e9" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <rect width="600" height="720" rx="20" fill="${primary}"/>
  <rect x="0" y="0" width="600" height="8" fill="${secondary}"/>
  <rect x="0" y="712" width="600" height="8" fill="${secondary}"/>
  <text x="40" y="80" ${fonts} font-size="13" font-weight="700" fill="${secondary}" letter-spacing="6">BUSINESS CARD</text>
  <line x1="40" y1="100" x2="120" y2="100" stroke="${secondary}" stroke-width="3"/>
  <text x="40" y="160" ${fonts} font-size="30" font-weight="800" fill="#fff">Professional</text>
  <text x="40" y="195" ${fonts} font-size="16" font-weight="500" fill="#fff" opacity="0.7">Connect instantly via QR</text>
  <rect x="120" y="240" width="360" height="360" rx="14" fill="#fff"/>
  <image href="{{QR}}" x="120" y="240" width="360" height="360"/>
  <text x="300" y="650" text-anchor="middle" ${fonts} font-size="20" font-weight="800" fill="${secondary}" letter-spacing="3">${label}</text>
  <text x="300" y="678" text-anchor="middle" ${fonts} font-size="11" font-weight="500" fill="#fff" opacity="0.5" letter-spacing="3">SAVE TO CONTACTS</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 10 — Wedding Invitation
   ========================================================= */
const weddingInvite: Template = {
  id: "wedding-invite",
  name: "Wedding Invite",
  category: "Events",
  premium: true,
  thumbBg: "#fdf2f8",
  render: ({ label = "RSVP", primary = "#9d174d", secondary = "#fbcfe8" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <rect width="600" height="760" rx="24" fill="#fff"/>
  <rect x="20" y="20" width="560" height="720" rx="16" fill="none" stroke="${secondary}" stroke-width="3"/>
  <rect x="32" y="32" width="536" height="696" rx="10" fill="none" stroke="${primary}" stroke-width="1" stroke-dasharray="3 4"/>
  <!-- floral corners -->
  <g fill="${secondary}" opacity="0.7">
    <circle cx="80" cy="80" r="14"/>
    <circle cx="100" cy="70" r="8"/>
    <circle cx="70" cy="100" r="8"/>
    <circle cx="520" cy="80" r="14"/>
    <circle cx="500" cy="70" r="8"/>
    <circle cx="530" cy="100" r="8"/>
    <circle cx="80" cy="680" r="14"/>
    <circle cx="520" cy="680" r="14"/>
  </g>
  <text x="300" y="140" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-style="italic" font-size="48" font-weight="700" fill="${primary}">Save the Date</text>
  <line x1="220" y1="170" x2="380" y2="170" stroke="${primary}" stroke-width="1"/>
  <text x="300" y="200" text-anchor="middle" ${fonts} font-size="13" font-weight="500" fill="${primary}" letter-spacing="6" opacity="0.7">YOU'RE INVITED</text>
  <rect x="140" y="240" width="320" height="320" rx="10" fill="#fff"/>
  <image href="{{QR}}" x="140" y="240" width="320" height="320"/>
  <text x="300" y="620" text-anchor="middle" ${fonts} font-size="26" font-weight="700" fill="${primary}" letter-spacing="6">${label}</text>
  <text x="300" y="660" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-style="italic" font-size="16" fill="${primary}" opacity="0.7">scan with your phone</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 11 — Phone Mockup
   ========================================================= */
const phoneMockup: Template = {
  id: "phone-mockup",
  name: "Phone Mockup",
  category: "Modern",
  thumbBg: "#1f2937",
  render: ({ label = "SCAN ME", primary = "#111827" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 760" width="480" height="760">
  <defs><filter id="phoneSh"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-opacity="0.18"/></filter></defs>
  <rect x="40" y="20" width="400" height="720" rx="50" fill="${primary}" filter="url(#phoneSh)"/>
  <rect x="56" y="36" width="368" height="688" rx="38" fill="#fff"/>
  <rect x="190" y="44" width="100" height="22" rx="11" fill="${primary}"/>
  <circle cx="280" cy="55" r="4" fill="#374151"/>
  <text x="240" y="120" text-anchor="middle" ${fonts} font-size="14" font-weight="700" fill="#9ca3af" letter-spacing="3">QR KADOMBINI</text>
  <rect x="80" y="160" width="320" height="320" rx="14" fill="#f9fafb"/>
  <image href="{{QR}}" x="80" y="160" width="320" height="320"/>
  <text x="240" y="540" text-anchor="middle" ${fonts} font-size="28" font-weight="800" fill="${primary}" letter-spacing="3">${label}</text>
  <text x="240" y="572" text-anchor="middle" ${fonts} font-size="13" font-weight="500" fill="#9ca3af">Hold your camera over the code</text>
  <rect x="160" y="610" width="160" height="48" rx="24" fill="${primary}"/>
  <text x="240" y="642" text-anchor="middle" ${fonts} font-size="14" font-weight="700" fill="#fff" letter-spacing="2">OPEN LINK</text>
  <circle cx="240" cy="700" r="14" fill="none" stroke="${primary}" stroke-width="3"/>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 12 — Gradient Frame
   ========================================================= */
const gradientFrame: Template = {
  id: "gradient-frame",
  name: "Gradient Glow",
  category: "Modern",
  thumbBg: "#a78bfa",
  render: ({ label = "SCAN ME", primary = "#8b5cf6" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="gfG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="50%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <filter id="gfBlur"><feGaussianBlur stdDeviation="20"/></filter>
  </defs>
  <rect width="600" height="720" rx="32" fill="#fff"/>
  <rect x="20" y="20" width="560" height="680" rx="24" fill="url(#gfG)" opacity="0.7" filter="url(#gfBlur)"/>
  <rect x="40" y="40" width="520" height="640" rx="20" fill="#fff"/>
  <rect x="40" y="40" width="520" height="640" rx="20" fill="none" stroke="url(#gfG)" stroke-width="6"/>
  <rect x="120" y="120" width="360" height="360" rx="14" fill="#fff"/>
  <image href="{{QR}}" x="120" y="120" width="360" height="360"/>
  <rect x="80" y="540" width="440" height="80" rx="40" fill="url(#gfG)"/>
  <text x="300" y="592" text-anchor="middle" ${fonts} font-size="30" font-weight="800" fill="#fff" letter-spacing="6">${label}</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 13 — No Frame (raw)
   ========================================================= */
const noFrame: Template = {
  id: "none",
  name: "No Frame",
  category: "Minimal",
  thumbBg: "#ffffff",
  render: () => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480">
  <rect width="480" height="480" fill="#fff"/>
  <image href="{{QR}}" x="0" y="0" width="480" height="480"/>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 14 — Scan Me Pill
   ========================================================= */
const scanMePill: Template = {
  id: "scan-me-pill",
  name: "Scan Me Pill",
  category: "Classic",
  thumbBg: "#ede9fe",
  render: ({ label = "SCAN ME", primary = "#6d28d9" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 620" width="520" height="620">
  <rect width="520" height="620" rx="20" fill="#fff"/>
  <rect x="10" y="10" width="500" height="600" rx="16" fill="none" stroke="${primary}" stroke-width="6"/>
  <rect x="60" y="60" width="400" height="400" rx="10" fill="#fff"/>
  <image href="{{QR}}" x="60" y="60" width="400" height="400"/>
  <rect x="60" y="500" width="400" height="80" rx="40" fill="${primary}"/>
  <text x="260" y="552" text-anchor="middle" ${fonts} font-size="30" font-weight="800" fill="#fff" letter-spacing="6">${label}</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 15 — Neon Glow Dark
   ========================================================= */
const neonGlow: Template = {
  id: "neon-glow",
  name: "Neon Glow",
  category: "Modern",
  premium: true,
  thumbBg: "#0a0a14",
  render: ({ label = "SCAN ME", primary = "#22d3ee" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6" result="b1"/>
      <feGaussianBlur stdDeviation="14" result="b2"/>
      <feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="600" height="720" rx="28" fill="#0a0a14"/>
  <rect x="30" y="30" width="540" height="660" rx="20" fill="none" stroke="${primary}" stroke-width="3" filter="url(#neon)"/>
  <rect x="120" y="160" width="360" height="360" rx="12" fill="#fff"/>
  <image href="{{QR}}" x="120" y="160" width="360" height="360"/>
  <text x="300" y="100" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="${primary}" letter-spacing="8" filter="url(#neon)">QR KADOMBINI</text>
  <text x="300" y="600" text-anchor="middle" ${fonts} font-size="34" font-weight="900" fill="${primary}" letter-spacing="8" filter="url(#neon)">${label}</text>
  <text x="300" y="650" text-anchor="middle" ${fonts} font-size="12" font-weight="500" fill="#fff" opacity="0.5" letter-spacing="6">SCAN WITH ANY CAMERA</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 16 — Minimal Caption
   ========================================================= */
const minimalCaption: Template = {
  id: "minimal-caption",
  name: "Minimal Caption",
  category: "Minimal",
  thumbBg: "#ffffff",
  render: ({ label = "SCAN ME", primary = "#000" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 600" width="500" height="600">
  <rect width="500" height="600" fill="#fff"/>
  <image href="{{QR}}" x="50" y="50" width="400" height="400"/>
  <text x="250" y="510" text-anchor="middle" ${fonts} font-size="36" font-weight="800" fill="${primary}" letter-spacing="4">${label}</text>
  <text x="250" y="550" text-anchor="middle" ${fonts} font-size="13" font-weight="400" fill="#666" letter-spacing="2">qr-kadombini.app</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE 17 — Ribbon Banner
   ========================================================= */
const ribbonBanner: Template = {
  id: "ribbon-banner",
  name: "Ribbon Banner",
  category: "Classic",
  thumbBg: "#fef3c7",
  render: ({ label = "SCAN ME", primary = "#dc2626", secondary = "#fbbf24" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <rect width="600" height="720" rx="20" fill="${secondary}"/>
  <rect x="20" y="100" width="560" height="540" rx="14" fill="#fff"/>
  <path d="M40 60 L560 60 L540 130 L60 130 Z" fill="${primary}"/>
  <path d="M40 60 L20 100 L60 130 Z" fill="#a01a10"/>
  <path d="M560 60 L580 100 L540 130 Z" fill="#a01a10"/>
  <text x="300" y="105" text-anchor="middle" ${fonts} font-size="24" font-weight="800" fill="#fff" letter-spacing="4">SPECIAL OFFER</text>
  <rect x="120" y="180" width="360" height="360" rx="10" fill="#fff"/>
  <image href="{{QR}}" x="120" y="180" width="360" height="360"/>
  <rect x="100" y="580" width="400" height="60" rx="30" fill="${primary}"/>
  <text x="300" y="618" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="#fff" letter-spacing="4">${label}</text>
</svg>`.trim(),
};

/* =========================================================
   FLORAL HELPERS — reusable decorative pieces
   ========================================================= */
const floralCorner = (x: number, y: number, scale: number, color: string, rotate = 0) => `
<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">
  <path d="M0 0 C 20 -10 40 -10 50 10 C 40 0 25 5 20 20 C 15 5 5 5 0 0 Z" fill="${color}" opacity="0.85"/>
  <circle cx="50" cy="10" r="8" fill="${color}"/>
  <circle cx="50" cy="10" r="4" fill="#fff" opacity="0.6"/>
  <path d="M-5 25 C 10 30 25 25 35 40 C 25 35 12 38 5 50 C 0 38 -5 32 -5 25 Z" fill="${color}" opacity="0.6"/>
  <circle cx="35" cy="40" r="6" fill="${color}"/>
  <path d="M20 -10 Q 30 -25 50 -20" stroke="${color}" stroke-width="2" fill="none" opacity="0.7"/>
  <ellipse cx="42" cy="-22" rx="6" ry="3" fill="${color}" opacity="0.7" transform="rotate(-30 42 -22)"/>
</g>`;

const sparkle = (x: number, y: number, size: number, color: string) => `
<g transform="translate(${x} ${y})">
  <path d="M0 -${size} L${size * 0.3} -${size * 0.3} L${size} 0 L${size * 0.3} ${size * 0.3} L0 ${size} L-${size * 0.3} ${size * 0.3} L-${size} 0 L-${size * 0.3} -${size * 0.3} Z" fill="${color}"/>
</g>`;

/* =========================================================
   TEMPLATE — Floral Botanical
   ========================================================= */
const floralBotanical: Template = {
  id: "floral-botanical",
  name: "Floral Botanical",
  category: "Celebration",
  premium: true,
  thumbBg: "#fdf2f8",
  render: ({ label = "SCAN ME", primary = "#db2777", secondary = "#15803d" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <radialGradient id="flBg" cx="0.5" cy="0.4" r="0.8">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#fce7f3"/>
    </radialGradient>
  </defs>
  <rect width="600" height="720" rx="32" fill="url(#flBg)"/>
  <rect x="40" y="40" width="520" height="640" rx="20" fill="none" stroke="${primary}" stroke-width="1.5" opacity="0.4"/>
  ${floralCorner(40, 40, 1.6, primary, 0)}
  ${floralCorner(560, 40, 1.6, primary, 90)}
  ${floralCorner(560, 680, 1.6, primary, 180)}
  ${floralCorner(40, 680, 1.6, primary, 270)}
  ${floralCorner(40, 40, 1.2, secondary, 25)}
  ${floralCorner(560, 680, 1.2, secondary, 205)}
  <rect x="120" y="180" width="360" height="360" rx="14" fill="#fff" stroke="${primary}" stroke-width="2" opacity="0.9"/>
  <image href="{{QR}}" x="130" y="190" width="340" height="340"/>
  <text x="300" y="125" text-anchor="middle" ${fonts} font-size="22" font-weight="400" fill="${secondary}" font-style="italic" letter-spacing="3">~ a moment for you ~</text>
  <text x="300" y="600" text-anchor="middle" ${fonts} font-size="32" font-weight="800" fill="${primary}" letter-spacing="6">${label}</text>
  <line x1="220" y1="625" x2="380" y2="625" stroke="${primary}" stroke-width="1" opacity="0.5"/>
  <text x="300" y="652" text-anchor="middle" ${fonts} font-size="12" font-weight="500" fill="#888" letter-spacing="3">qr-kadombini.app</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Wedding Floral
   ========================================================= */
const weddingFloral: Template = {
  id: "wedding-floral",
  name: "Wedding Floral",
  category: "Celebration",
  premium: true,
  thumbBg: "#fef9f3",
  render: ({ label = "SCAN FOR DETAILS", primary = "#9d174d", secondary = "#a78b3c" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="wfBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffaf2"/>
      <stop offset="100%" stop-color="#fce8d4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="20" fill="url(#wfBg)"/>
  <!-- arch -->
  <path d="M80 280 Q 80 80 300 80 Q 520 80 520 280 L 520 660 L 80 660 Z" fill="none" stroke="${secondary}" stroke-width="3" opacity="0.5"/>
  <path d="M80 280 Q 80 80 300 80 Q 520 80 520 280" fill="none" stroke="${primary}" stroke-width="1" opacity="0.4" stroke-dasharray="2 4"/>
  ${floralCorner(80, 80, 1.4, primary, 30)}
  ${floralCorner(520, 80, 1.4, primary, 60)}
  ${floralCorner(80, 80, 1.0, secondary, 60)}
  ${floralCorner(520, 80, 1.0, secondary, 30)}
  ${floralCorner(80, 660, 1.2, secondary, 270)}
  ${floralCorner(520, 660, 1.2, secondary, 180)}
  <text x="300" y="170" text-anchor="middle" ${fonts} font-size="42" font-weight="400" fill="${primary}" font-style="italic">Save the Date</text>
  <text x="300" y="200" text-anchor="middle" ${fonts} font-size="14" font-weight="600" fill="${secondary}" letter-spacing="6">TOGETHER FOREVER</text>
  <rect x="160" y="240" width="280" height="280" rx="10" fill="#fff" stroke="${secondary}" stroke-width="2"/>
  <image href="{{QR}}" x="170" y="250" width="260" height="260"/>
  <text x="300" y="565" text-anchor="middle" ${fonts} font-size="20" font-weight="700" fill="${primary}" letter-spacing="3">${label}</text>
  <line x1="240" y1="585" x2="280" y2="585" stroke="${secondary}" stroke-width="1.5"/>
  <circle cx="300" cy="585" r="4" fill="${secondary}"/>
  <line x1="320" y1="585" x2="360" y2="585" stroke="${secondary}" stroke-width="1.5"/>
  <text x="300" y="615" text-anchor="middle" ${fonts} font-size="11" font-weight="500" fill="#888" letter-spacing="3">RSVP \u00b7 Directions \u00b7 Registry</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Gaye Holud (Bengali pre-wedding turmeric ceremony)
   ========================================================= */
const gayeHolud: Template = {
  id: "gaye-holud",
  name: "Gaye Holud",
  category: "Celebration",
  premium: true,
  thumbBg: "#fef3c7",
  render: ({ label = "JOIN THE CELEBRATION", primary = "#ca8a04", secondary = "#dc2626" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="ghBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="50%" stop-color="#fde68a"/>
      <stop offset="100%" stop-color="#fcd34d"/>
    </linearGradient>
    <pattern id="ghDots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="2" fill="${secondary}" opacity="0.25"/>
      <circle cx="0" cy="0" r="1.5" fill="${primary}" opacity="0.4"/>
      <circle cx="40" cy="40" r="1.5" fill="${primary}" opacity="0.4"/>
    </pattern>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#ghBg)"/>
  <rect width="600" height="720" rx="24" fill="url(#ghDots)"/>
  <!-- decorative mandala arc -->
  <g transform="translate(300 130)">
    <circle r="70" fill="none" stroke="${secondary}" stroke-width="2" opacity="0.3"/>
    <circle r="60" fill="none" stroke="${secondary}" stroke-width="1" opacity="0.4" stroke-dasharray="4 4"/>
    <circle r="50" fill="${primary}" opacity="0.15"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a})"><path d="M0 -55 Q -8 -65 0 -75 Q 8 -65 0 -55 Z" fill="${secondary}" opacity="0.7"/></g>`).join("")}
    <text y="6" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="${secondary}" letter-spacing="2">\u0997\u09be\u09df\u09c7 \u09b9\u09b2\u09c1\u09a6</text>
  </g>
  <text x="300" y="240" text-anchor="middle" ${fonts} font-size="14" font-weight="700" fill="${secondary}" letter-spacing="6">HALDI CEREMONY</text>
  <rect x="160" y="270" width="280" height="280" rx="14" fill="#fff" stroke="${secondary}" stroke-width="3"/>
  <rect x="170" y="280" width="260" height="260" rx="6" fill="#fff"/>
  <image href="{{QR}}" x="170" y="280" width="260" height="260"/>
  <!-- marigold strings -->
  <g>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${60 + i * 40}" cy="600" r="6" fill="${primary}"/><circle cx="${60 + i * 40}" cy="600" r="3" fill="${secondary}"/>`).join("")}
  </g>
  <text x="300" y="650" text-anchor="middle" ${fonts} font-size="20" font-weight="800" fill="${secondary}" letter-spacing="4">${label}</text>
  <text x="300" y="680" text-anchor="middle" ${fonts} font-size="12" font-weight="500" fill="#7c2d12" letter-spacing="3" font-style="italic">an evening of color & joy</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — New Year
   ========================================================= */
const newYear: Template = {
  id: "new-year",
  name: "New Year Bash",
  category: "Celebration",
  premium: true,
  thumbBg: "#0f172a",
  render: ({ label = "CHEERS TO 2026", primary = "#fbbf24", secondary = "#a855f7" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="nyBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1437"/>
      <stop offset="50%" stop-color="#2a1a5e"/>
      <stop offset="100%" stop-color="#0b1437"/>
    </linearGradient>
    <radialGradient id="nyGlow" cx="0.5" cy="0.3" r="0.6">
      <stop offset="0%" stop-color="${primary}" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="${primary}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#nyBg)"/>
  <rect width="600" height="720" rx="24" fill="url(#nyGlow)"/>
  <!-- fireworks -->
  ${[
    [120, 130, primary],
    [480, 110, secondary],
    [80, 580, secondary],
    [520, 600, primary],
    [300, 90, "#ec4899"],
  ].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; const r = 30; return `<line x1="0" y1="0" x2="${Math.cos(a) * r}" y2="${Math.sin(a) * r}" stroke="${c}" stroke-width="2" opacity="0.8"/><circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="2.5" fill="${c}"/>`; }).join("")}<circle r="4" fill="#fff"/></g>`).join("")}
  ${sparkle(180, 250, 6, "#fff")}
  ${sparkle(420, 240, 5, primary)}
  ${sparkle(150, 480, 4, secondary)}
  ${sparkle(450, 510, 6, "#fff")}
  <text x="300" y="200" text-anchor="middle" ${fonts} font-size="48" font-weight="900" fill="${primary}" letter-spacing="4">HAPPY</text>
  <text x="300" y="260" text-anchor="middle" ${fonts} font-size="56" font-weight="900" fill="#fff" letter-spacing="6">NEW YEAR</text>
  <rect x="160" y="295" width="280" height="280" rx="14" fill="#fff" stroke="${primary}" stroke-width="3"/>
  <image href="{{QR}}" x="170" y="305" width="260" height="260"/>
  <text x="300" y="620" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="${primary}" letter-spacing="6">${label}</text>
  <text x="300" y="660" text-anchor="middle" ${fonts} font-size="12" font-weight="500" fill="#cbd5e1" letter-spacing="3">\u00b7 countdown party \u00b7 fireworks \u00b7 dance \u00b7</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Anniversary
   ========================================================= */
const anniversary: Template = {
  id: "anniversary",
  name: "Anniversary",
  category: "Celebration",
  thumbBg: "#fdf2f8",
  render: ({ label = "OUR LOVE STORY", primary = "#9d174d", secondary = "#f59e0b" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="anvBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff5f8"/>
      <stop offset="100%" stop-color="#fce7f3"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#anvBg)"/>
  <rect x="30" y="30" width="540" height="660" rx="16" fill="none" stroke="${secondary}" stroke-width="2"/>
  <rect x="42" y="42" width="516" height="636" rx="12" fill="none" stroke="${primary}" stroke-width="0.5" opacity="0.4"/>
  <!-- hearts -->
  <g transform="translate(300 130)">
    <path d="M0 30 C -40 -10 -60 -30 -30 -50 C -10 -60 0 -40 0 -30 C 0 -40 10 -60 30 -50 C 60 -30 40 -10 0 30 Z" fill="${primary}"/>
    <path d="M0 25 C -30 -5 -45 -22 -22 -38 C -8 -45 0 -30 0 -25 C 0 -30 8 -45 22 -38 C 45 -22 30 -5 0 25 Z" fill="${secondary}" opacity="0.6"/>
  </g>
  <text x="300" y="220" text-anchor="middle" ${fonts} font-size="38" font-weight="400" font-style="italic" fill="${primary}">Happy Anniversary</text>
  <line x1="200" y1="240" x2="280" y2="240" stroke="${secondary}" stroke-width="1.5"/>
  <text x="300" y="245" text-anchor="middle" ${fonts} font-size="14" fill="${secondary}" font-weight="700" letter-spacing="2">\u2765</text>
  <line x1="320" y1="240" x2="400" y2="240" stroke="${secondary}" stroke-width="1.5"/>
  <rect x="160" y="270" width="280" height="280" rx="14" fill="#fff" stroke="${primary}" stroke-width="2"/>
  <image href="{{QR}}" x="170" y="280" width="260" height="260"/>
  <text x="300" y="600" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="${primary}" letter-spacing="4">${label}</text>
  <text x="300" y="635" text-anchor="middle" ${fonts} font-size="12" fill="#a16207" letter-spacing="3" font-style="italic">scan to relive our journey</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Happy Birthday
   ========================================================= */
const happyBirthday: Template = {
  id: "happy-birthday",
  name: "Happy Birthday",
  category: "Celebration",
  thumbBg: "#fef3c7",
  render: ({ label = "SCAN FOR SURPRISE", primary = "#7c3aed", secondary = "#ec4899" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="hbBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7ed"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#hbBg)"/>
  <!-- confetti -->
  ${Array.from({ length: 30 }, (_, i) => { const colors = [primary, secondary, "#fbbf24", "#10b981", "#3b82f6"]; const c = colors[i % 5]; const x = (i * 73) % 580 + 10; const y = (i * 41) % 100 + 40; const r = (i * 37) % 40; return `<rect x="${x}" y="${y}" width="10" height="4" fill="${c}" transform="rotate(${r} ${x + 5} ${y + 2})"/>`; }).join("")}
  <!-- balloons -->
  <g transform="translate(80 200)">
    <ellipse cx="0" cy="0" rx="28" ry="34" fill="${secondary}"/>
    <path d="M0 34 L-4 44 L4 44 Z" fill="${secondary}"/>
    <path d="M0 44 Q 10 80 -5 130" stroke="#94a3b8" stroke-width="1.5" fill="none"/>
    <ellipse cx="-10" cy="-12" rx="6" ry="4" fill="#fff" opacity="0.5"/>
  </g>
  <g transform="translate(520 220)">
    <ellipse cx="0" cy="0" rx="28" ry="34" fill="${primary}"/>
    <path d="M0 34 L-4 44 L4 44 Z" fill="${primary}"/>
    <path d="M0 44 Q -10 80 5 130" stroke="#94a3b8" stroke-width="1.5" fill="none"/>
    <ellipse cx="-10" cy="-12" rx="6" ry="4" fill="#fff" opacity="0.5"/>
  </g>
  <text x="300" y="195" text-anchor="middle" ${fonts} font-size="46" font-weight="900" fill="${primary}" letter-spacing="2">HAPPY</text>
  <text x="300" y="245" text-anchor="middle" ${fonts} font-size="46" font-weight="900" fill="${secondary}" letter-spacing="4">BIRTHDAY!</text>
  <rect x="160" y="280" width="280" height="280" rx="14" fill="#fff" stroke="${primary}" stroke-width="3"/>
  <image href="{{QR}}" x="170" y="290" width="260" height="260"/>
  <!-- cake -->
  <g transform="translate(300 600)">
    <rect x="-50" y="0" width="100" height="40" rx="4" fill="${primary}"/>
    <rect x="-50" y="0" width="100" height="8" fill="${secondary}"/>
    <line x1="0" y1="-20" x2="0" y2="0" stroke="#fbbf24" stroke-width="3"/>
    <path d="M0 -28 Q -3 -22 0 -18 Q 3 -22 0 -28 Z" fill="#f59e0b"/>
  </g>
  <text x="300" y="675" text-anchor="middle" ${fonts} font-size="18" font-weight="800" fill="${primary}" letter-spacing="4">${label}</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Conference / Tech event
   ========================================================= */
const conference: Template = {
  id: "conference",
  name: "Conference",
  category: "Events",
  thumbBg: "#0f172a",
  render: ({ label = "JOIN THE SESSION", primary = "#3b82f6", secondary = "#06b6d4" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="cfBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1224"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="cfStripe" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="${secondary}"/>
    </linearGradient>
    <pattern id="cfGrid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="${primary}" stroke-width="0.5" opacity="0.15"/>
    </pattern>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#cfBg)"/>
  <rect width="600" height="720" rx="24" fill="url(#cfGrid)"/>
  <rect x="0" y="0" width="600" height="6" fill="url(#cfStripe)"/>
  <rect x="0" y="714" width="600" height="6" fill="url(#cfStripe)"/>
  <text x="40" y="80" ${fonts} font-size="11" font-weight="700" fill="${secondary}" letter-spacing="6">[ KEYNOTE \u00b7 2026 ]</text>
  <text x="40" y="135" ${fonts} font-size="40" font-weight="900" fill="#fff" letter-spacing="-1">DEV.SUMMIT</text>
  <text x="40" y="175" ${fonts} font-size="14" font-weight="500" fill="#94a3b8">Building the next generation of products</text>
  <line x1="40" y1="200" x2="560" y2="200" stroke="${primary}" stroke-width="1" opacity="0.3"/>
  <rect x="160" y="240" width="280" height="280" rx="14" fill="#fff"/>
  <image href="{{QR}}" x="170" y="250" width="260" height="260"/>
  <!-- glow accents -->
  <circle cx="160" cy="240" r="6" fill="${secondary}"/>
  <circle cx="440" cy="240" r="6" fill="${primary}"/>
  <circle cx="160" cy="520" r="6" fill="${primary}"/>
  <circle cx="440" cy="520" r="6" fill="${secondary}"/>
  <text x="300" y="570" text-anchor="middle" ${fonts} font-size="22" font-weight="800" fill="#fff" letter-spacing="6">${label}</text>
  <text x="300" y="600" text-anchor="middle" ${fonts} font-size="11" font-weight="500" fill="#94a3b8" letter-spacing="3">SCHEDULE \u00b7 SPEAKERS \u00b7 LIVESTREAM</text>
  <g transform="translate(40 660)">
    <circle r="6" fill="${secondary}"/>
    <text x="14" y="4" ${fonts} font-size="11" font-weight="700" fill="#94a3b8" letter-spacing="2">LIVE</text>
  </g>
  <text x="560" y="664" text-anchor="end" ${fonts} font-size="11" font-weight="600" fill="#475569" letter-spacing="2">qr-kadombini.app</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Baby Shower
   ========================================================= */
const babyShower: Template = {
  id: "baby-shower",
  name: "Baby Shower",
  category: "Celebration",
  thumbBg: "#e0f2fe",
  render: ({ label = "RSVP TO JOIN", primary = "#0284c7", secondary = "#fbcfe8" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="bsBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0f9ff"/>
      <stop offset="100%" stop-color="#fdf2f8"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="28" fill="url(#bsBg)"/>
  <!-- clouds -->
  <g fill="#fff" opacity="0.95">
    <ellipse cx="120" cy="120" rx="40" ry="22"/>
    <ellipse cx="150" cy="110" rx="32" ry="20"/>
    <ellipse cx="480" cy="150" rx="44" ry="24"/>
    <ellipse cx="510" cy="138" rx="32" ry="18"/>
  </g>
  <!-- stars -->
  ${sparkle(80, 220, 5, primary)}
  ${sparkle(520, 240, 6, secondary)}
  ${sparkle(550, 580, 5, primary)}
  ${sparkle(60, 600, 4, secondary)}
  <text x="300" y="220" text-anchor="middle" ${fonts} font-size="36" font-weight="400" font-style="italic" fill="${primary}">Oh Baby!</text>
  <text x="300" y="250" text-anchor="middle" ${fonts} font-size="13" font-weight="700" fill="${primary}" letter-spacing="6">A LITTLE ONE IS ON THE WAY</text>
  <rect x="160" y="280" width="280" height="280" rx="20" fill="#fff" stroke="${secondary}" stroke-width="6"/>
  <image href="{{QR}}" x="170" y="290" width="260" height="260"/>
  <!-- rocking horse / footprints -->
  <g transform="translate(170 600)" fill="${primary}" opacity="0.7">
    <ellipse cx="0" cy="0" rx="10" ry="14"/>
    <circle cx="-7" cy="-12" r="3"/>
    <circle cx="-2" cy="-14" r="3"/>
    <circle cx="4" cy="-13" r="3"/>
    <circle cx="9" cy="-10" r="3"/>
  </g>
  <g transform="translate(430 610)" fill="${primary}" opacity="0.7">
    <ellipse cx="0" cy="0" rx="10" ry="14"/>
    <circle cx="-7" cy="-12" r="3"/>
    <circle cx="-2" cy="-14" r="3"/>
    <circle cx="4" cy="-13" r="3"/>
    <circle cx="9" cy="-10" r="3"/>
  </g>
  <text x="300" y="615" text-anchor="middle" ${fonts} font-size="20" font-weight="800" fill="${primary}" letter-spacing="4">${label}</text>
  <text x="300" y="645" text-anchor="middle" ${fonts} font-size="11" font-weight="500" fill="#7c3aed" letter-spacing="3">date \u00b7 time \u00b7 venue \u00b7 registry</text>
</svg>`.trim(),
};

/* =========================================================
   TEMPLATE — Graduation
   ========================================================= */
const graduation: Template = {
  id: "graduation",
  name: "Graduation",
  category: "Celebration",
  thumbBg: "#1e1b4b",
  render: ({ label = "WE DID IT!", primary = "#facc15", secondary = "#1e1b4b" }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <defs>
    <linearGradient id="grBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${secondary}"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
  </defs>
  <rect width="600" height="720" rx="24" fill="url(#grBg)"/>
  <rect x="30" y="30" width="540" height="660" rx="16" fill="none" stroke="${primary}" stroke-width="2" stroke-dasharray="6 4" opacity="0.7"/>
  <!-- mortarboard -->
  <g transform="translate(300 150)">
    <path d="M-90 0 L0 -40 L90 0 L0 40 Z" fill="${secondary}" stroke="${primary}" stroke-width="2"/>
    <rect x="-40" y="0" width="80" height="36" rx="4" fill="${secondary}" stroke="${primary}" stroke-width="2"/>
    <line x1="0" y1="0" x2="60" y2="20" stroke="${primary}" stroke-width="2"/>
    <circle cx="60" cy="20" r="6" fill="${primary}"/>
    <path d="M60 26 Q 56 50 70 60" stroke="${primary}" stroke-width="2" fill="none"/>
  </g>
  <text x="300" y="240" text-anchor="middle" ${fonts} font-size="32" font-weight="900" fill="${primary}" letter-spacing="4">CLASS OF 2026</text>
  <line x1="220" y1="260" x2="380" y2="260" stroke="${primary}" stroke-width="1" opacity="0.5"/>
  <rect x="160" y="290" width="280" height="280" rx="14" fill="#fff"/>
  <image href="{{QR}}" x="170" y="300" width="260" height="260"/>
  <text x="300" y="615" text-anchor="middle" ${fonts} font-size="28" font-weight="900" fill="${primary}" letter-spacing="6">${label}</text>
  <text x="300" y="650" text-anchor="middle" ${fonts} font-size="11" font-weight="500" fill="#a5b4fc" letter-spacing="4">CONGRATULATIONS \u00b7 SCAN FOR PHOTOS</text>
</svg>`.trim(),
};

export const TEMPLATES: Template[] = [
  noFrame,
  modernCard,
  scanMePill,
  minimalBorder,
  minimalCaption,
  speechBubble,
  gradientFrame,
  neonGlow,
  polaroid,
  phoneMockup,
  ribbonBanner,
  restaurantMenu,
  coffeeShop,
  eventTicket,
  socialCard,
  businessCard,
  weddingInvite,
  // Celebration & event templates
  floralBotanical,
  weddingFloral,
  gayeHolud,
  newYear,
  anniversary,
  happyBirthday,
  babyShower,
  graduation,
  conference,
];

export const TEMPLATE_CATEGORIES = [
  "All",
  "Minimal",
  "Modern",
  "Classic",
  "Business",
  "Celebration",
  "Events",
  "Food & Drink",
  "Social",
] as const;

export const getTemplate = (id: string): Template => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
