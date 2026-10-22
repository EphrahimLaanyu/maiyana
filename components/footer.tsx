import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { InstagramLogo } from "@phosphor-icons/react/dist/ssr/InstagramLogo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-lead">
        <div>
          <p className="eyebrow light">Your private sanctuary</p>
          <h2>The silence is<br/><em>calling.</em></h2>
        </div>
        <Link className="circle-link" href="/contact" aria-label="Book your stay at Mayiana">
          <ArrowUpRight size={28}/>
        </Link>
      </div>

      <div className="footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">M</span>
            <span><b>MAYIANA</b><small>SAMBURU · KENYA</small></span>
          </div>
          <p>
            An exclusive private villa in Samburu, Northern Kenya — offering unhurried tranquility, contemporary architectural comfort, and panoramic savanna views.
          </p>
        </div>

        <div>
          <span>The Residence</span>
          <Link href="/the-house">The House</Link>
          <Link href="/explore-samburu">Explore Samburu</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/contact">Book Your Stay</Link>
        </div>

        <div>
          <span>Find Us</span>
          <p>Samburu County<br/>Northern Kenya<br/>0.5104° N · 37.1612° E</p>
          <a href="mailto:hello@mayianasamburu.com">hello@mayianasamburu.com</a>
        </div>

        <div>
          <span>Connect</span>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <InstagramLogo size={20}/> Instagram
          </a>
          <a href="/contact">Inquiries & Reservations</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Mayiana Samburu. Private Villa Accommodation.</span>
        <span>A sanctuary of calm under northern skies.</span>
      </div>
    </footer>
  );
}
