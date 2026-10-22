import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Reveal } from "@/components/reveal";
import { BeadLine } from "@/components/safari-motifs";

export const metadata: Metadata = {
  title: "Our Story | The Mayiana Vision",
  description: "The story of Mayiana Villa: an architectural private sanctuary built in the northern Kenyan savanna, offering unhurried tranquility and respectful hospitality.",
};

export default function About() {
  return (
    <>
      <section className="page-hero">
        <Image
          src="/images/mayiana-hero-exterior.jpg"
          alt="Mayiana Villa in the Samburu landscape"
          fill
          priority
        />
        <div>
          <p className="eyebrow light">Born of this place</p>
          <h1>Rooted in<br /><em>Samburu.</em></h1>
        </div>
        <p className="sub">
          A private architectural sanctuary created for those seeking seclusion, quiet luxury, and an authentic connection to northern Kenya.
        </p>
      </section>

      <section className="section">
        <div className="story-grid">
          <Reveal>
            <p className="eyebrow">Our Beginning</p>
            <h2>A home where the wild meets stillness.</h2>
          </Reveal>
          <Reveal className="prose" delay={0.1}>
            <p>
              Mayiana began with a vision: to build a private home in Samburu that feels completely at one with the land. While northern Kenya is renowned for its iconic wildlife and rugged beauty, we felt what was missing was a genuine private home — a place where travelers, families, and creators could stay without the schedule of a lodge or the rush of a tour group.
            </p>
            <p>
              Mayiana means <em>blessing</em> in the Samburu language. From the soaring cathedral ceilings to the shaded terraces and solar-powered amenities, every corner of the villa is built to provide an unhurried haven. Here, mornings begin with fresh coffee as the sun lights up the mountain ridges, and nights end beneath a canopy of stars.
            </p>
            <p>
              We operate with deep respect for our neighbors and the natural ecosystems. The property relies on clean solar energy, supports local community staff, and encourages travelers to experience Samburu on their own terms.
            </p>
          </Reveal>
        </div>

        <div className="split-image">
          <Reveal>
            <div style={{ height: "100%", position: "relative" }}>
              <Image src="/images/mayiana-living-doors.jpg" alt="Mayiana open living room looking outdoors" fill />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div style={{ height: "100%", position: "relative" }}>
              <Image src="/images/mayiana-sunrise.jpg" alt="Sunrise over Samburu mountains" fill />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream)" }}>
        <BeadLine />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Our Values</p>
            <h2>What guides us.</h2>
          </Reveal>
          <Reveal>
            <p>
              True luxury is not excess. It is space, privacy, unhurried time, and the rare privilege of feeling truly at home in the wild.
            </p>
          </Reveal>
        </div>

        <div className="values">
          <article className="value">
            <span className="num">01</span>
            <h3>Privacy & Space</h3>
            <p>Exclusive use of the entire villa and grounds ensures your stay is undisturbed, peaceful, and entirely on your own schedule.</p>
          </article>
          <article className="value">
            <span className="num">02</span>
            <h3>Respect for Land</h3>
            <p>100% solar powered, thoughtful water conservation, and deep partnerships with the local Samburu community.</p>
          </article>
          <article className="value">
            <span className="num">03</span>
            <h3>Gentle Hospitality</h3>
            <p>Attentive local caretaker support that respects your solitude while ensuring your stay is seamless from arrival to farewell.</p>
          </article>
        </div>

        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Link href="/contact" className="button dark">
            Plan your stay at Mayiana <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
