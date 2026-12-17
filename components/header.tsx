"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Buying", href: "/buying-property" },
  { label: "Selling", href: "/selling-property" },
  { label: "Markets", href: "/markets" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071B33] text-white">
      <div className="mx-auto flex min-h-[4.5rem] w-full max-w-[80rem] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Property Pathways home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#C9A34A] text-sm font-bold text-[#E8D6A5]">
            PP
          </span>
          <span className="leading-tight">
            <span className="block text-[0.7rem] font-semibold tracking-[0.16em] sm:text-xs">
              PROPERTY PATHWAYS
            </span>
            <span className="mt-1 hidden text-[0.58rem] tracking-[0.12em] text-white/55 sm:block">
              INTERNATIONAL PROPERTY INFORMATION
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-xs tracking-[0.08em] transition-colors hover:text-[#E8D6A5] ${
                pathname === item.href ? "text-[#E8D6A5]" : "text-white/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="button-primary min-h-10 px-4 text-[0.65rem]">
            Make an enquiry
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-sm border border-white/25 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="h-px w-5 bg-white" />
          <span className="h-px w-5 bg-white" />
          <span className="h-px w-5 bg-white" />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#071B33] px-5 py-3 md:hidden"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="block border-b border-white/10 py-4 text-sm text-white/85"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="button-primary mt-4 w-full"
            onClick={() => setMenuOpen(false)}
          >
            Make an enquiry
          </Link>
        </nav>
      )}
    </header>
  );
}
