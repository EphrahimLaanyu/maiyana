"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", index: "01" },
  { href: "/the-house", label: "The House", index: "02" },
  { href: "/explore-samburu", label: "Explore Samburu", index: "03" },
  { href: "/about", label: "Our story", index: "04" },
  { href: "/contact", label: "Book your stay", index: "05" },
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
        <Link href="/" className="nav-brand" aria-label="Mayiana Samburu home">
          <span className="nav-monogram"><i/>M</span>
          <span className="nav-wordmark"><b>MAYIANA</b><small>SAMBURU · KENYA</small></span>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          {links.map(link => (
            <Link key={link.href} className={path === link.href ? "active" : ""} href={link.href}>
              <span>{link.label}</span>
              <i/>
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="nav-plan">
          <span>Book your stay</span>
          <i><ArrowUpRight size={16}/></i>
        </Link>

        <button className="nav-menu-button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mayiana-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span className="menu-label">{open ? "Close" : "Menu"}</span><span className="menu-lines"><i/><i/></span>
        </button>
      </div>

      <div className="nav-overlay" id="mayiana-menu" aria-hidden={!open}>
        <div className="nav-overlay-art">
          <Image src="/images/mayiana-living-grand.jpg" alt="Mayiana living room interior" fill sizes="45vw" priority={false}/>
          <div className="nav-art-caption">
            <span>Mayiana Sanctuary · Samburu</span>
            <p>Your private architectural retreat<br/>in the northern wilderness.</p>
          </div>
        </div>
        <div className="nav-overlay-main">
          <p className="nav-overlay-kicker">Experience Mayiana</p>
          <nav className="nav-overlay-links" aria-label="Menu navigation">
            {links.map(link => (
              <Link key={link.href} className={path === link.href ? "active" : ""} href={link.href}>
                <sup>{link.index}</sup>
                <span>{link.label}</span>
                <ArrowUpRight size={22}/>
              </Link>
            ))}
          </nav>
          <div className="nav-overlay-bottom">
            <div>
              <span>Location</span>
              <p>0.5104° N · 37.1612° E<br/>Samburu County, Northern Kenya</p>
            </div>
            <div>
              <span>Inquiries</span>
              <a href="mailto:hello@mayianasamburu.com">hello@mayiana<br/>samburu.com</a>
            </div>
            <div>
              <span>Follow</span>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
