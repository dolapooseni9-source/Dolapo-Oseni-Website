import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowUpRightIcon, MailIcon } from "@/components/Icons";
import { buildGmailComposeUrl, siteContent } from "@/data/siteContent";
import { getNavItems } from "@/lib/navigation";

export function SiteFooter() {
  const navItems = getNavItems();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070709]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5EA0]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#121218]">
                <DoMonogram size={30} decorative />
              </span>
              <span className="text-base font-semibold tracking-tight text-[#F5F5F7]">
                {siteContent.owner.name}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8B8C4]">
              {siteContent.owner.availabilityLabel}. Reach out directly by email
              or connect via any verified freelance profile.
            </p>

            <div className="mt-5">
              <a
                href={buildGmailComposeUrl("Portfolio Inquiry — Dolapo Oseni")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-4 py-2 text-sm font-medium text-[#F5F5F7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] hover:shadow-[0_0_24px_rgba(255,59,139,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <MailIcon className="h-4 w-4 text-[#FF88BC] transition-transform duration-200 group-hover:scale-110" />
                <span>{siteContent.owner.email}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#A1A1B2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF88BC]" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1B2]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#C4C4D0] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1B2]">
              Freelance Profiles
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {siteContent.profiles.map((profile) => (
                <li key={profile.id}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#C4C4D0] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#8D8D9E]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 text-xs text-[#8D8D9E] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteContent.owner.name}. All rights reserved.
          </p>
          <p>Built with care — direct contact only, no tracking forms.</p>
        </div>
      </div>
    </footer>
  );
}
