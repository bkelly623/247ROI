/** Shared nav/footer structure — two service groups site-wide. */

export const SERVICE_GROUP_INQUIRIES = {
  title: "Get more from incoming inquiries",
  links: [
    { label: "Missed-call text back", href: "/missed-call-text-back" },
    { label: "AI receptionist", href: "/ai-employees/ai-receptionist" },
    { label: "Lead follow-up", href: "/ai-lead-response-system" },
    { label: "Booking & review requests", href: "/missed-call-text-back#booking-reviews" },
  ],
} as const;

export const SERVICE_GROUP_OPERATIONS = {
  title: "Make the business easier to run",
  links: [
    { label: "Workflow automation & integrations", href: "/workflow-automation-consultant" },
    { label: "Dashboards & client portals", href: "/custom-business-dashboard" },
    { label: "Custom software & AI assistants", href: "/internal-tools-for-small-business" },
    { label: "AI agents for business", href: "/ai-agents-for-business" },
  ],
} as const;

/** Focus target landing pages — custom AI employees for trades/service businesses. */
export const SERVICE_GROUP_AI_EMPLOYEES = {
  title: "AI employees",
  links: [
    { label: "Custom AI employee (hub)", href: "/custom-ai-employee" },
    { label: "AI office manager for contractors", href: "/ai-office-manager-for-contractors" },
    { label: "AI quote follow-up for contractors", href: "/ai-quote-follow-up" },
    { label: "Construction bid automation", href: "/construction-bid-automation" },
    { label: "All AI employee roles", href: "/ai-employees" },
  ],
} as const;

export const PRIMARY_NAV_LINKS = [
  { name: "Missed-call text back", href: "/missed-call-text-back" },
  { name: "AI receptionist", href: "/ai-employees/ai-receptionist" },
  { name: "Custom software", href: "/internal-tools-for-small-business" },
  { name: "About", href: "/about" },
] as const;

export const CLIENT_LOGIN_HREF = "https://portal.get247roi.com";

export const FOOTER_COMPANY = {
  legalName: "247ROI LLC",
  email: "brendan@get247roi.com",
  area: "Broomall / Philadelphia area",
} as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Client login", href: CLIENT_LOGIN_HREF },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-of-service" },
] as const;