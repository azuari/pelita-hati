"use client";

import Link from "@/components/NavLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo, IconMenu } from "./Icons";

const LINKS = [
  { href: "/rujukan/", label: "Rujukan" },
  { href: "/etika-kerja/", label: "Etika Kerja" },
  { href: "/teknologi/", label: "Teknologi" },
  { href: "/prinsip/", label: "Prinsip Kami" },
];

export default function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const isActive = (href: string) => path.startsWith(href.replace(/\/$/, ""));

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Pelita Hati, laman utama">
          <Logo />
          <div>
            <div className="brand-name">Pelita Hati</div>
            <div className="brand-tag">Ilmu bersumber untuk warga kerja</div>
          </div>
        </Link>
        <button
          className="menu-toggle"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <IconMenu />
        </button>
        <nav className={`nav${open ? " open" : ""}`} aria-label="Navigasi utama">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link href="/tanya/" className="btn btn-primary">
            Tanya Pelita
          </Link>
        </nav>
      </div>
    </header>
  );
}
