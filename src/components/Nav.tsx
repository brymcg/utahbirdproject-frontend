"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "home" },
  { href: "/how-it-works", label: "how it works" },
  { href: "/birds", label: "birds" },
  { href: "/build-log", label: "build log" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border sticky top-0 bg-bg/92 backdrop-blur-md z-100">
      <div className="max-w-[860px] mx-auto px-8 flex items-center justify-between h-14">
        <Link href="/" className="font-mono text-[13px] text-amber tracking-wide">
          BWP-001 / McGowan Family
        </Link>
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-[13px] tracking-wide transition-colors ${
                pathname === link.href ? "text-text" : "text-text2 hover:text-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
