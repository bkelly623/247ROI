/** Shared menu and footer. AI employees and estimating lead; phone tools live in the footer only. */

export const SERVICE_GROUP_AI_EMPLOYEES = {
  title: "AI employees",
  links: [
    { label: "Estimating and bids", href: "/construction-bid-automation" },
    { label: "Quote follow-up", href: "/ai-quote-follow-up" },
    { label: "Office manager", href: "/ai-office-manager-for-contractors" },
    { label: "Built for your business", href: "/custom-ai-employee" },
    { label: "All AI employee roles", href: "/ai-employees" },
  ],
} as const;

export const SERVICE_GROUP_OPERATIONS = {
  title: "Custom builds",
  links: [
    { label: "Workflow automation", href: "/workflow-automation-consultant" },
    { label: "Dashboards and portals", href: "/custom-business-dashboard" },
    { label: "Internal tools", href: "/internal-tools-for-small-business" },
    { label: "What to automate first", href: "/what-should-my-business-automate-first" },
  ],
} as const;

/** Footer only. */
export const SERVICE_GROUP_INQUIRIES = {
  title: "Phone and lead tools",
  links: [
    { label: "Missed-call text back", href: "/missed-call-text-back" },
    { label: "AI receptionist", href: "/ai-employees/ai-receptionist" },
    { label: "Lead response", href: "/ai-lead-response-system" },
  ],
} as const;

export const MENU_GROUPS = [SERVICE_GROUP_AI_EMPLOYEES, SERVICE_GROUP_OPERATIONS] as const;
export const FOOTER_GROUPS = [SERVICE_GROUP_AI_EMPLOYEES, SERVICE_GROUP_OPERATIONS, SERVICE_GROUP_INQUIRIES] as const;

export const PRIMARY_NAV_LINKS = [
  { name: "Estimating and bids", href: "/construction-bid-automation" },
  { name: "Quote follow-up", href: "/ai-quote-follow-up" },
  { name: "Office manager", href: "/ai-office-manager-for-contractors" },
  { name: "Articles", href: "/articles" },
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
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Client login", href: CLIENT_LOGIN_HREF },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-of-service" },
] as const;
