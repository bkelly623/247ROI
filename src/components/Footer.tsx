import Link from "next/link";
import Image from "next/image";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/app/components/cta";
import {
  FOOTER_COMPANY,
  FOOTER_COMPANY_LINKS,
  SERVICE_GROUP_AI_EMPLOYEES,
  SERVICE_GROUP_INQUIRIES,
  SERVICE_GROUP_OPERATIONS,
} from "@/lib/siteNavigation";
import { SITE_LOGO_ALT, SITE_LOGO_INTRINSIC, SITE_LOGO_PATH, siteLogoFooterImageClassName } from "@/lib/siteLogo";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-12 text-zinc-300">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Link href="/" className="inline-flex rounded-lg bg-black px-2 py-1.5">
              <Image
                src={SITE_LOGO_PATH}
                alt={SITE_LOGO_ALT}
                width={SITE_LOGO_INTRINSIC.width}
                height={SITE_LOGO_INTRINSIC.height}
                className={siteLogoFooterImageClassName}
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Practical automation, custom software and AI built around your business.
            </p>
            <div className="mt-4 space-y-1 text-sm">
              <p className="font-semibold text-white">{FOOTER_COMPANY.legalName}</p>
              <a
                href={PRIMARY_PHONE_HREF}
                data-track-event="phone_click"
                data-track-source="footer"
                className="inline-flex min-h-11 items-center font-semibold text-orange-300 hover:underline"
              >
                {PRIMARY_PHONE_DISPLAY}
              </a>
              <p>
                <a href={`mailto:${FOOTER_COMPANY.email}`} className="hover:text-orange-300 hover:underline">
                  {FOOTER_COMPANY.email}
                </a>
              </p>
              <p className="text-zinc-400">{FOOTER_COMPANY.area}</p>
            </div>
          </div>
          {[SERVICE_GROUP_INQUIRIES, SERVICE_GROUP_OPERATIONS, SERVICE_GROUP_AI_EMPLOYEES].map((group) => (
            <div key={group.title}>
              <h2 className="font-semibold text-white text-sm leading-snug">{group.title}</h2>
              <ul className="mt-3 space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm hover:text-orange-300 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="font-semibold text-white">Company</h2>
            <ul className="mt-3 space-y-1">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center text-sm hover:text-orange-300 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-zinc-800 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 247ROI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}