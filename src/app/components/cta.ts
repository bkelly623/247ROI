/** Primary conversion path: contact Brendan. */
export const CALENDAR_PATH = "/contact";
export const HIRE_AUDIT_PATH = "/contact";

/** @deprecated Legacy in-page contact hash. */
export const BOOKING_ANCHOR = "#contact";

/** Primary business line — navbar, footer, “contact the business”. */
export const PRIMARY_PHONE_HREF = "tel:+16103003001";
export const PRIMARY_PHONE_DISPLAY = "(610) 300-3001";

/** AI receptionist sample line — low-key mention on receptionist page only. */
export const AI_VOICE_SAMPLE_PHONE_HREF = "tel:+16109987247";
export const AI_VOICE_SAMPLE_PHONE_DISPLAY = "(610) 998-7247";

/** @deprecated Legacy receptionist demo line. */
export const AI_RECEPTIONIST_CTA_PHONE_HREF = "tel:+18663602529";
export const AI_RECEPTIONIST_CTA_PHONE_DISPLAY = "(866) 360-2529";

/** @deprecated Legacy demo number aliases. */
export const DEMO_PHONE_HREF = AI_RECEPTIONIST_CTA_PHONE_HREF;
export const DEMO_PHONE_DISPLAY = AI_RECEPTIONIST_CTA_PHONE_DISPLAY;

export const CTA_LABEL_NAV = "Talk to Brendan";
export const HERO_PRIMARY_CTA_LABEL = "Talk to Brendan";

/** Under-CTA contact link — must read as a real hyperlink (shared class). */
export const BOOK_SETUP_CALL_LINK_CLASSNAME =
  "inline-block text-sm font-semibold text-primary underline underline-offset-4 decoration-2 decoration-primary/80 hover:decoration-primary hover:text-primary/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

/** “Your business line” card (e.g. services) — not the demo number. */
export const BUSINESS_LINE_CTA_LABEL = "Call 247ROI";
export const DEMO_CTA_LABEL = "See how it works";
export const DEMO_CARD_BUTTON_LABEL = "See Examples";

export const CTA_MICRO = "Practical first step—no long audit required.";
export const DEMO_SUBTEXT = "Illustrative examples, not client case studies.";

/** Optional legacy scheduling route replacement. */
export const BOOKING_URL = CALENDAR_PATH;