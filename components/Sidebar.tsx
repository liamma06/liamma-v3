"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SOCIAL_ITEMS } from "@/lib/site";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="sidebar-nav hidden md:flex sticky top-0 shrink-0 flex-col items-end pt-15 pr-2 w-56 h-screen pb-10 bg-background">
      <div className="flex flex-col items-end gap-10">
        {NAV_ITEMS.map(({ label, href }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`text-right text-[15px] px-3 py-1 w-full transition-colors duration-150 leading-snug ${active ? 'text-foreground font-medium' : 'text-subtle font-normal'}`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex gap-5 pr-3 pt-10">
        {SOCIAL_ITEMS.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-colors duration-150 text-subtle"
          >
            {icon}
          </a>
        ))}
      </div>
    </nav>
  );
}
