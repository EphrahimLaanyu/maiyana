import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { InstagramLogo } from "@phosphor-icons/react/dist/ssr/InstagramLogo";

export function Footer() {
  return <footer className="footer">
    <div className="footer-lead"><p className="eyebrow light">Begin your story</p><h2>The wild is<br/><em>waiting.</em></h2><Link className="circle-link" href="/contact"><ArrowUpRight size={28}/></Link></div>
    <div className="footer-grid"><div><div className="brand footer-brand"><span className="brand-mark">M</span><span><b>MAIYANA</b><small>SAMBURU</small></span></div><p>Immersive journeys, thoughtfully rooted in the landscapes and living cultures of Northern Kenya.</p></div><div><span>Explore</span><Link href="/about">Our story</Link><Link href="/packages">Journeys</Link><Link href="/contact">Plan a safari</Link></div><div><span>Find us</span><p>Samburu County<br/>Northern Kenya</p><a href="mailto:hello@maiyanasamburu.com">hello@maiyanasamburu.com</a></div><div><span>Follow the journey</span><a href="#"><InstagramLogo size={20}/> Instagram</a></div></div>
    <div className="footer-bottom"><span>© 2026 Maiyana Samburu</span><span>Made with reverence for the wild.</span></div>
  </footer>;
}
