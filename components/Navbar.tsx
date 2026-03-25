"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/library", label: "Library" },
  { href: "/add-game", label: "Add Game" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-700 bg-zinc-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-none border border-zinc-600 bg-zinc-900 text-xs font-bold uppercase leading-8 text-purple-300">
            GL
          </span>
          <span className="font-orbitron text-lg font-semibold tracking-wide text-purple-200">
            Gaming Library Tracker
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          {links.map((link) => {
            const isActive = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-none border px-3 py-1 text-[13px] font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "border-purple-400 bg-zinc-900 text-purple-200"
                    : "border-transparent text-zinc-400 hover:border-zinc-600 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
