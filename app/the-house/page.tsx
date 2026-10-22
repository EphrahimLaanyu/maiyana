import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { WifiHigh } from "@phosphor-icons/react/dist/ssr/WifiHigh";
import { Sun } from "@phosphor-icons/react/dist/ssr/Sun";
import { Bed } from "@phosphor-icons/react/dist/ssr/Bed";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { Sparkle } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { Drop } from "@phosphor-icons/react/dist/ssr/Drop";
import { Car } from "@phosphor-icons/react/dist/ssr/Car";
import { CookingPot } from "@phosphor-icons/react/dist/ssr/CookingPot";
import { Reveal } from "@/components/reveal";
import { BeadLine } from "@/components/safari-motifs";

export const metadata: Metadata = {
  title: "The House & Accommodation",
  description: "Explore Mayiana's private villa accommodation in Samburu: spacious master and deluxe suites, soaring cathedral living lounge, fully equipped kitchen, Starlink Wi-Fi, and 24/7 solar power.",
};

const rooms = [
  {
    title: "The Master Suite",
    subtitle: "Sanctuary of Rest",
    description: "An expansive suite designed for serene comfort. Features a plush upholstered king bed with elegant mosquito canopy netting, a deep shag rug, a dedicated wooden writing desk nook, and private en-suite bathroom access with walk-in shower.",
    features: ["King-size upholstered bed", "Mosquito canopy netting", "Dedicated writing study desk", "Large floor-to-ceiling glass doors", "En-suite bathroom with black vessel sink"],
    image1: "/images/mayiana-master-bedroom.jpg",
    image2: "/images/mayiana-master-suite-wide.jpg",
  },
  {
    title: "Deluxe Guest Bedrooms",
    subtitle: "Warmth & Savanna Light",
    description: "Bathed in natural morning light, these double bedrooms are accented with warm red-orange rugs that echo the Samburu soil. Crisp white cotton bedding, reading nightstands, and large windows looking onto acacia trees create a restorative space.",
    features: ["Double bed with plush headboard", "Custom canopy draping", "Vibrant artisanal area rug", "Wardrobe and dressing storage", "Cross-breeze ventilation & natural light"],
    image1: "/images/mayiana-deluxe-bedroom.jpg",
    image2: "/images/mayiana-deluxe-bed-detail.jpg",
  },
  {
    title: "Grand Living Lounge",
    subtitle: "Cathedral Ceilings & Clerestory Light",
    description: "The heart of the villa. Double-height soaring ceilings and high architectural clerestory windows flood the lounge with soft daylight. Plush armchairs, deep sofas, and a central crystal chandelier make it the ultimate gathering space.",
    features: ["Double-height cathedral ceiling", "Clerestory natural light windows", "Plush oversized armchairs & sofas", "Flat-screen TV with streaming access", "Opens directly to patio verandas"],
    image1: "/images/mayiana-living-grand.jpg",
    image2: "/images/mayiana-living-doors.jpg",
  },
  {
    title: "Open-Plan Dining & Kitchen",
    subtitle: "Gather, Cook & Dine",
    description: "Whether you prefer self-catering or arranging for a private local cook, the kitchen is fully appointed with full-size refrigeration, gas stovetop, oven, and cookware. The handcrafted wooden dining table seats guests comfortably for shared meals.",
    features: ["Solid wood dining table & settings", "Breakfast bar counter", "Full refrigerator & freezer", "Gas cooking range & oven", "Coffee maker, kettle & cookware"],
    image1: "/images/mayiana-living-dining.jpg",
    image2: "/images/mayiana-bedroom-study.jpg",
  },
  {
    title: "Panoramic Balconies & Terraces",
    subtitle: "Living Out in the Open",
    description: "Multiple outdoor living areas on both levels feature lush artificial green turf and weather-resistant woven Acapulco-style chairs. Savor sunrise coffees, afternoon books, or evening sundowners overlooking the acacia landscape.",
    features: ["Upper & lower panoramic balconies", "Artificial turf green carpet", "Woven lounge armchairs & coffee tables", "Sunset & sunrise horizon views", "Ambient vintage evening lanterns"],
    image1: "/images/mayiana-balcony-turf.jpg",
    image2: "/images/mayiana-balcony-chairs.jpg",
  },
  {
    title: "Modern Designer Bathrooms",
    subtitle: "Sleek Contemporary Amenities",
    description: "Clean lines and luxury finishes define the bathrooms. Featuring matte black oval vessel sinks, designer black tapware, walk-in rainfall showers, modern wall-hung black toilets, and open dressing shelving.",
    features: ["Matte black ceramic vessel sinks", "Modern wall-hung black toilet", "Continuous hot water supply", "Marble-tiled walls & floor", "Separate dressing room shelving"],
    image1: "/images/mayiana-bathroom-sink.jpg",
    image2: "/images/mayiana-dressing-room.jpg",
  },
];

const amenities = [
  { icon: Sun, title: "24/7 Solar Electricity", desc: "Reliable, clean solar power with heavy-duty battery storage ensures uninterrupted lights and device charging day and night." },
  { icon: WifiHigh, title: "High-Speed Starlink Wi-Fi", desc: "Fast satellite broadband connectivity across the entire villa, perfect for remote working, video streaming, and staying connected." },
  { icon: Drop, title: "Fresh Borehole Water", desc: "Private on-site borehole water supply with solar-heated continuous hot showers throughout the home." },
  { icon: CookingPot, title: "Fully Equipped Kitchen", desc: "Complete with gas range, full-size fridge/freezer, cookware, dinnerware, and coffee station for effortless self-catering." },
  { icon: Sparkle, title: "On-Site Caretaker", desc: "A dedicated property caretaker is on hand to assist with luggage, morning terrace setup, firewood, and property upkeep." },
  { icon: ShieldCheck, title: "Private & Gated Security", desc: "Secluded private grounds with secure perimeter and 24-hour on-site guard ensuring total peace of mind." },
  { icon: Car, title: "Secure 4x4 Parking", desc: "Spacious private parking area capable of accommodating multiple safari Land Cruisers and personal vehicles." },
  { icon: Bed, title: "Canopy Mosquito Netting", desc: "Every bed is fitted with breathable, draped canopy netting for undisturbed, peaceful savanna slumber." },
];

export default function TheHouse() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image
          src="/images/mayiana-exterior-day.jpg"
          alt="Mayiana Villa exterior architecture in Samburu"
          fill
          priority
        />
        <div>
          <p className="eyebrow light">The Residence</p>
          <h1>Crafted for<br /><em>stillness.</em></h1>
        </div>
        <p className="sub">
          Architectural elegance meets off-grid serenity. An exclusive private villa designed to bring the beauty of Samburu inside while offering supreme modern comfort.
        </p>
      </section>

      {/* Philosophy of the House */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <BeadLine />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Exclusive Sanctuary</p>
            <h2>Your home in<br /><em>the wilderness.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Mayiana is rented on an exclusive-use basis. When you book, the entire residence, private grounds, and verandas belong solely to your party. No shared lobbies, no crowded dining halls — just the peaceful freedom of a luxury private villa.
            </p>
          </Reveal>
        </div>

        {/* Quick Highlights Grid */}
        <div className="values" style={{ marginTop: 20 }}>
          <article className="value">
            <span className="num">01</span>
            <h3>Total Seclusion</h3>
            <p>Nestled in a private enclave in Samburu County with uninterrupted views of the plains, native birds, and starry skies.</p>
          </article>
          <article className="value">
            <span className="num">02</span>
            <h3>Flexible Living</h3>
            <p>Equally ideal for a romantic couple getaway, a family vacation, a small safari group, or a focused creative retreat.</p>
          </article>
          <article className="value">
            <span className="num">03</span>
            <h3>Modern Self-Reliance</h3>
            <p>Powered by the northern sun with continuous solar electricity, hot water, and high-speed satellite Starlink Wi-Fi.</p>
          </article>
        </div>
      </section>

      {/* Room by Room Deep Dive */}
      <section className="section" style={{ background: "var(--paper)" }}>
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Spaces & Suites</p>
            <h2>Tour the<br /><em>interiors.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Every room has been styled with high-quality natural materials, local ochre tones, and generous natural airflow to keep the interior cool and refreshing.
            </p>
          </Reveal>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 100 }}>
          {rooms.map((room, idx) => (
            <article
              key={room.title}
              style={{
                display: "grid",
                gridTemplateColumns: idx % 2 === 0 ? "1.1fr 0.9fr" : "0.9fr 1.1fr",
                gap: "5vw",
                alignItems: "center",
              }}
            >
              <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                <Reveal>
                  <p className="eyebrow">{room.subtitle}</p>
                  <h3 style={{ fontSize: "clamp(38px, 4.5vw, 62px)", margin: "14px 0 20px" }}>{room.title}</h3>
                  <p style={{ lineHeight: 1.85, color: "#5b5d54", fontSize: 15 }}>{room.description}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
                    {room.features.map((feat) => (
                      <li key={feat} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13, color: "#3a3c35" }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ember)" }} />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              <div style={{ order: idx % 2 === 0 ? 2 : 1 }}>
                <Reveal delay={0.12}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 14, height: 460 }}>
                    <div style={{ position: "relative", borderRadius: 18, overflow: "hidden" }}>
                      <Image src={room.image1} alt={room.title} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ position: "relative", borderRadius: 18, overflow: "hidden" }}>
                      <Image src={room.image2} alt={`${room.title} detail`} fill style={{ objectFit: "cover" }} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Amenities & Utilities */}
      <section className="section" style={{ background: "var(--forest)", color: "var(--cream)" }}>
        <BeadLine light />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow light">Off-Grid Comfort</p>
            <h2>Villa amenities &<br /><em>facilities.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ color: "#d0d4cd" }}>
              Experience remote northern Kenya without compromising on modern convenience. Everything you need for an effortless, self-sufficient stay.
            </p>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            marginTop: 40,
          }}
        >
          {amenities.map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title}>
                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: 20,
                    padding: 32,
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "var(--sun)",
                      color: "var(--ink)",
                      display: "grid",
                      placeItems: "center",
                      marginBottom: 20,
                    }}
                  >
                    <Icon size={24} weight="bold" />
                  </div>
                  <h3 style={{ fontSize: 24, margin: "0 0 10px" }}>{item.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#d5d8cf", margin: 0 }}>{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Evening & Night at the Villa */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Nightfall at Mayiana</p>
            <h2>When the stars<br /><em>take over.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              As evening arrives, warm exterior wall lanterns illuminate the villa while the vast African sky reveals constellations untouched by city lights.
            </p>
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 20, height: 520 }}>
          <Reveal>
            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 24, overflow: "hidden" }}>
              <Image src="/images/mayiana-exterior-night.jpg" alt="Mayiana Villa illuminated at night" fill style={{ objectFit: "cover" }} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 24, overflow: "hidden" }}>
              <Image src="/images/mayiana-veranda-night.jpg" alt="Mayiana veranda with lanterns at night" fill style={{ objectFit: "cover" }} />
            </div>
          </Reveal>
        </div>

        <div style={{ textAlign: "center", marginTop: 70 }}>
          <Link href="/contact" className="button dark">
            Reserve the entire villa <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
