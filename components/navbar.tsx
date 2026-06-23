"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "Our story", index: "02" },
  { href: "/packages", label: "Journeys", index: "03" },
  { href: "/contact", label: "Contact", index: "04" },
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 38);
      setHidden(y > 180 && y > lastY.current + 5 && !open);
      if (y < lastY.current - 5 || y < 180) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nav-premium ${scrolled || path !== "/" ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""} ${open ? "menu-is-open" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="nav-brand" aria-label="Maiyana Samburu home">
          <span className="nav-monogram"><i/>M</span>
          <span className="nav-wordmark"><b>MAIYANA</b><small>SAMBURU · KENYA</small></span>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          {links.map(link => <Link key={link.href} className={path === link.href ? "active" : ""} href={link.href}><span>{link.label}</span><i/></Link>)}
        </nav>

        <Link href="/packages#builder" className="nav-plan"><span>Plan a journey</span><i><ArrowUpRight size={16}/></i></Link>

        <button className="nav-menu-button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="safari-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span className="menu-label">{open ? "Close" : "Menu"}</span><span className="menu-lines"><i/><i/></span>
        </button>
      </div>

      <div className="nav-overlay" id="safari-menu" aria-hidden={!open}>
        <div className="nav-overlay-art"><Image src="/images/lion.jpg" alt="Lion in Samburu" fill sizes="45vw" priority={false}/><div className="nav-art-caption"><span>Maiyana field note · 01</span><p>Somewhere beyond the<br/>familiar, wonder waits.</p></div></div>
        <div className="nav-overlay-main">
          <p className="nav-overlay-kicker">Explore Maiyana</p>
          <nav className="nav-overlay-links" aria-label="Menu navigation">{links.map(link => <Link key={link.href} className={path === link.href ? "active" : ""} href={link.href}><sup>{link.index}</sup><span>{link.label}</span><ArrowUpRight size={22}/></Link>)}</nav>
          <div className="nav-overlay-bottom"><div><span>Find us</span><p>0.5104° N · 37.1612° E<br/>Samburu, Northern Kenya</p></div><div><span>Say hello</span><a href="mailto:hello@maiyanasamburu.com">hello@maiyana<br/>samburu.com</a></div><div><span>Follow</span><a href="#">Instagram ↗</a></div></div>
        </div>
      </div>
    </header>
  );
}
