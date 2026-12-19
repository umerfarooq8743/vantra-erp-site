import Link from "next/link";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { getContactChannels } from "@/data/site-config";
import { AuthorCredit } from "./author-credit";
import { Logo } from "./logo";

export function Footer() {
  const channels = getContactChannels();
  return (
    <footer className="border-t border-line bg-bg-deep">
      <div className="mx-auto grid max-w-[var(--container-wide)] gap-10 px-[var(--gutter)] py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-fg-2">{siteConfig.description}</p>
          {(channels.email || channels.phone || channels.address) && (
            <ul className="mt-5 space-y-1 text-sm text-fg-2">
              {channels.email && (
                <li>
                  <a href={channels.email.href} className="hover:text-fg">
                    {channels.email.value}
                  </a>
                </li>
              )}
              {channels.phone && (
                <li>
                  <a href={channels.phone.href} className="hover:text-fg">
                    {channels.phone.value}
                  </a>
                </li>
              )}
              {channels.address && <li>{channels.address}</li>}
            </ul>
          )}
        </div>
        {footerNav.map((group) => (
          <div key={group.title}>
            <h2 className="font-sans text-sm font-semibold tracking-normal text-fg">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-fg-2 transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[var(--container-wide)] flex-col gap-3 px-[var(--gutter)] py-5 text-xs text-fg-3 lg:flex-row lg:items-center lg:justify-between">
          <p>
            {siteConfig.name} {siteConfig.version} · formerly {siteConfig.formerName}. Product previews on this site use synthetic demonstration data.
          </p>
          <AuthorCredit />
        </div>
      </div>
    </footer>
  );
}
