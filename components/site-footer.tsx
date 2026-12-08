import Link from "next/link";
import {
  LinkedinLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
  GithubLogoIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
} from "@phosphor-icons/react/dist/ssr";
import { BrandLogo } from "@/components/brand-logo";
import { ManageCookiesButton } from "@/components/manage-cookies-button";
import { footerNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedinLogoIcon },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeLogoIcon },
  { label: "X", href: siteConfig.socials.x, Icon: XLogoIcon },
  { label: "GitHub", href: siteConfig.socials.github, Icon: GithubLogoIcon },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-white/70">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="max-w-sm">
            <BrandLogo tone="light" />
            <p className="mt-5 text-sm leading-6 text-white/60">Less manual work, faster follow-ups and a clearer view of your business—with AI teammates configured around the way your team works.</p>

            <address className="mt-6 flex flex-col gap-2.5 text-sm not-italic text-white/60">
              <a
                href={`mailto:${siteConfig.contact.generalEmail}`}
                className="inline-flex items-center gap-2.5 hover:text-white"
              >
                <EnvelopeSimpleIcon size={17} weight="bold" className="text-brand-300" />
                {siteConfig.contact.generalEmail}
              </a>
              <span className="inline-flex items-start gap-2.5">
                <MapPinIcon size={17} weight="bold" className="mt-0.5 shrink-0 text-brand-300" />
                {siteConfig.address.full}
              </span>
            </address>

          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <p className="text-sm text-white/50">
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <p className="text-sm text-white/50">
              Developed by{" "}
              <a
                href={siteConfig.developer.url}
                target="_blank"
                rel="noopener"
                className="text-white/70 underline-offset-4 hover:text-white hover:underline"
              >
                {siteConfig.developer.name}
              </a>
            </p>
            <ManageCookiesButton />
          </div>
          <ul className="flex items-center gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/25 hover:bg-white/5 hover:text-white"
                >
                  <Icon size={19} weight="fill" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
