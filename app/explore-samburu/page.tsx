import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Compass } from "@phosphor-icons/react/dist/ssr/Compass";
import { Binoculars } from "@phosphor-icons/react/dist/ssr/Binoculars";
import { Car } from "@phosphor-icons/react/dist/ssr/Car";
import { Sun } from "@phosphor-icons/react/dist/ssr/Sun";
import { Reveal } from "@/components/reveal";
import { BeadLine } from "@/components/safari-motifs";

export const metadata: Metadata = {
  title: "Explore Samburu | Local Attractions & Wildlife",
  description: "Discover things to do in Samburu, Kenya: encounter the Samburu Special Five (Grevy's zebra, Beisa oryx), visit the Ewaso Nyiro River, hike Mt. Ololokwe, and tour Reteti Elephant Sanctuary while staying at Mayiana Villa.",
};

const specialFive = [
  {
    name: "Grevy’s Zebra",
    scientific: "Equus grevyi",
    image: "/images/explore-grevys-zebra.jpg",
    fact: "The largest and most endangered zebra species in the world, recognizable by its fine, pinstriped coat, white belly, and large, rounded mule-like ears.",
  },
  {
    name: "Beisa Oryx",
    scientific: "Oryx beisa",
    image: "/images/explore-beisa-oryx.jpg",
    fact: "A magnificent arid-adapted antelope with long, straight spear-like horns and striking black-and-white facial geometric markings.",
  },
  {
    name: "Grant’s Gazelle",
    scientific: "Nanger granti",
    image: "/images/explore-grants-gazelle.jpg",
    fact: "A swift and graceful plains resident with elegant lyre horns, often spotted browsing on low acacia shrubs around Mayiana's perimeter.",
  },
];

const nearbyAttractions = [
  {
    title: "Samburu & Buffalo Springs National Reserves",
    distance: "15–25 mins drive",
    tag: "Premier Wildlife Haven",
    description: "Famous for its extraordinary arid-adapted wildlife, dramatic red earth landscapes, and thriving predator populations including lions, leopards, and cheetahs. The open savanna allows for exceptional wildlife photography without crowds.",
    image: "/images/explore-game-drive.jpg",
    tips: "Best visited at dawn (06:00–09:30) and golden hour (16:00–18:30) when temperatures cool and big cats hunt.",
  },
  {
    title: "The Ewaso Nyiro River & Doum Palms",
    distance: "20 mins drive",
    tag: "Lifeline of the North",
    description: "The life-giving river of northern Kenya, flanked by ancient Doum Palms and acacia woodland. Watch large herds of elephants bathe in the brown waters, Nile crocodiles sunbathe on sandbanks, and troops of vervet monkeys play in the canopy.",
    image: "/images/explore-riverbed-zebra.jpg",
    tips: "An exceptional location for an afternoon picnic or a quiet riverside sundowner drink as the sun sets.",
  },
  {
    title: "Mount Ololokwe (The Sacred Table Mountain)",
    distance: "45 mins drive",
    tag: "Iconic Geological Landmark",
    description: "Rising dramatically over 1,000 meters above the flat savanna, Mt. Ololokwe is considered sacred by the local Samburu people. A guided morning hike to the flat summit rewards you with breathtaking 360-degree views of the Matthews Range and the northern wilderness.",
    image: "/images/explore-samburu-landscape.jpg",
    tips: "Start before sunrise to enjoy the climb in the cool morning air and catch sunrise from the cliffs.",
  },
  {
    title: "Reteti Elephant Sanctuary",
    distance: "1 hr drive (Namunyak Conservancy)",
    tag: "Community-Led Conservation",
    description: "The first community-owned and operated elephant rescue sanctuary in Africa. Dedicated Samburu keepers rescue, rehabilitate, and re-wild orphaned elephant calves, reticulated giraffes, and oryx back into northern Kenya's wild lands.",
    image: "/images/explore-acacia-dawn.jpg",
    tips: "Requires advance visitation booking for the morning or midday milk feeding sessions.",
  },
];

export default function ExploreSamburu() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image
          src="/images/explore-samburu-landscape.jpg"
          alt="Expansive Samburu savanna landscape and distant hills"
          fill
          priority
        />
        <div>
          <p className="eyebrow light">Nearby Attractions</p>
          <h1>The untamed<br /><em>frontier.</em></h1>
        </div>
        <p className="sub">
          Mayiana is your peaceful basecamp. We provide the comfort and seclusion of a private luxury home; northern Kenya provides the epic landscapes and wildlife.
        </p>
      </section>

      {/* Philosophy Banner */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <BeadLine />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Things to do in Samburu</p>
            <h2>We host your stay.<br /><em>Samburu provides the adventure.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Unlike cookie-cutter tour packages, staying at Mayiana gives you total independence. Explore at your own pace with your own vehicle, or let us connect you with experienced, certified local Samburu safari guides who know every game track and waterhole.
            </p>
          </Reveal>
        </div>

        {/* Feature Cards */}
        <div className="values" style={{ marginTop: 20 }}>
          <article className="value">
            <span className="num">01</span>
            <h3>Total Independence</h3>
            <p>Plan your game drives around your schedule. Stay out as long as you wish or return for a relaxed midday lunch on your private veranda.</p>
          </article>
          <article className="value">
            <span className="num">02</span>
            <h3>Trusted Local Guides</h3>
            <p>Our on-site host can recommend certified, respectful Samburu guides and rangers to accompany you into the reserves.</p>
          </article>
          <article className="value">
            <span className="num">03</span>
            <h3>4×4 Accessible</h3>
            <p>Easily access nearby gate entrances to Samburu National Reserve, Buffalo Springs, and community conservancies.</p>
          </article>
        </div>
      </section>

      {/* The Samburu Special Five */}
      <section className="section" style={{ background: "var(--forest)", color: "var(--cream)" }}>
        <BeadLine light />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow light">Iconic Wildlife</p>
            <h2>Meet the Samburu<br /><em>Special Five.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ color: "#d2d6cd" }}>
              Northern Kenya is home to five rare wildlife species found almost nowhere else on Earth. Keep your binoculars ready when heading out from Mayiana.
            </p>
          </Reveal>
        </div>

        <div className="experience-grid">
          {specialFive.map((animal, i) => (
            <Reveal key={animal.name} delay={i * 0.08}>
              <article className="experience-card">
                <span className="card-number">0{i + 1}</span>
                <Image src={animal.image} alt={animal.name} fill sizes="(max-width: 900px) 100vw, 33vw" />
                <div>
                  <span>{animal.scientific}</span>
                  <h3>{animal.name}</h3>
                  <p style={{ color: "#e8ece5", fontSize: 13, marginTop: 10, lineHeight: 1.6 }}>{animal.fact}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Nearby Attractions & Excursions */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Day Trips & Sights</p>
            <h2>Must-visit local<br /><em>attractions.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              From world-class game reserves to sacred peaks and community sanctuaries, all of these destinations are easy day excursions from Mayiana.
            </p>
          </Reveal>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 70 }}>
          {nearbyAttractions.map((item, idx) => (
            <article
              key={item.title}
              style={{
                display: "grid",
                gridTemplateColumns: idx % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                gap: "5vw",
                alignItems: "center",
                paddingBottom: 60,
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                <Reveal>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                    <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--ember)", fontWeight: 700 }}>
                      {item.tag}
                    </span>
                    <span style={{ fontSize: 11, color: "#888" }}>· {item.distance}</span>
                  </div>
                  <h3 style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "0 0 18px", lineHeight: 1.1 }}>{item.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.85, color: "#595b52" }}>{item.description}</p>
                  <div style={{ background: "var(--cream)", padding: "16px 20px", borderRadius: 14, marginTop: 20 }}>
                    <strong style={{ fontSize: 12, display: "block", color: "var(--ink)", marginBottom: 4 }}>Guest Tip</strong>
                    <span style={{ fontSize: 13, color: "#666" }}>{item.tips}</span>
                  </div>
                </Reveal>
              </div>

              <div style={{ order: idx % 2 === 0 ? 2 : 1 }}>
                <Reveal delay={0.12}>
                  <div style={{ position: "relative", width: "100%", height: 420, borderRadius: 24, overflow: "hidden" }}>
                    <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover" }} />
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Practical Guide for Visitors */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Practical Tips</p>
            <h2>Planning your<br /><em>safari drives.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Helpful local advice for guests planning self-drive or guided excursions around Samburu during their stay at Mayiana.
            </p>
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <Reveal>
            <div style={{ background: "#fff", padding: 32, borderRadius: 20, border: "1px solid var(--line)" }}>
              <Car size={32} color="var(--ember)" style={{ marginBottom: 16 }} />
              <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Vehicle Choice</h3>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                High-clearance 4×4 vehicles (such as Land Cruisers or Prados) are strongly recommended for game reserves and sandy riverbed terrain.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div style={{ background: "#fff", padding: 32, borderRadius: 20, border: "1px solid var(--line)" }}>
              <Compass size={32} color="var(--ember)" style={{ marginBottom: 16 }} />
              <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Park Entry Fees</h3>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                Reserve conservation fees can be paid via cashless electronic methods (eCitizen or card) directly at the park gates upon entry.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div style={{ background: "#fff", padding: 32, borderRadius: 20, border: "1px solid var(--line)" }}>
              <Binoculars size={32} color="var(--ember)" style={{ marginBottom: 16 }} />
              <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Local Guides</h3>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                Want an experienced spotter in your car? Ask our host to connect you with trusted, licensed community guides who know the land intimately.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div style={{ background: "#fff", padding: 32, borderRadius: 20, border: "1px solid var(--line)" }}>
              <Sun size={32} color="var(--ember)" style={{ marginBottom: 16 }} />
              <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Weather & Clothing</h3>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                Samburu is hot and sunny by day and refreshingly cool at night. Pack light breathable cottons, sun protection, and a warm fleece for early mornings.
              </p>
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 70 }}>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 20 }}>
            Ready to explore Samburu with the privacy of your own villa?
          </p>
          <Link href="/contact" className="button dark">
            Book your stay at Mayiana <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
