import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { WifiHigh } from "@phosphor-icons/react/dist/ssr/WifiHigh";
import { Sun } from "@phosphor-icons/react/dist/ssr/Sun";
import { Bed } from "@phosphor-icons/react/dist/ssr/Bed";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { Reveal } from "@/components/reveal";
import { AnimalTrack, BeadLine, SunMark } from "@/components/safari-motifs";
import { ScrollProgress } from "@/components/scroll-progress";

const villaHighlights = [
  {
    image: "/images/mayiana-master-bedroom.jpg",
    tag: "Master & Deluxe Suites",
    title: "Quiet slumber",
    copy: "Crisp white linens, mosquito canopy netting, handcrafted wood furnishings, and views that awaken with the sunrise.",
  },
  {
    image: "/images/mayiana-living-grand.jpg",
    tag: "High-Ceiling Living",
    title: "Room to breathe",
    copy: "Soaring double-height ceilings, clerestory light, plush armchairs, and an open layout made for unhurried conversations.",
  },
  {
    image: "/images/mayiana-balcony-turf.jpg",
    tag: "Panoramic Verandas",
    title: "Savanna terraces",
    copy: "Upper and lower balconies with artificial turf and woven lounge chairs looking out toward ancient acacia plains.",
  },
];

const dayChapters = [
  {
    time: "06:14",
    label: "Dawn",
    title: "Coffee over copper skies",
    copy: "Brew fresh Kenyan coffee in the kitchen and step out onto the terrace as the sun crests the Samburu ridges in golden amber.",
    image: "/images/mayiana-sunrise.jpg",
  },
  {
    time: "11:30",
    label: "Midday",
    title: "Sanctuary from the heat",
    copy: "Cool tiled floors, gentle cross-breezes, and high-speed Wi-Fi let you catch up on work, read, or nap in deep stillness.",
    image: "/images/mayiana-living-doors.jpg",
  },
  {
    time: "16:20",
    label: "Afternoon",
    title: "Explore Samburu on your terms",
    copy: "Take your vehicle into nearby Samburu National Reserve to spot Grevy's zebras, Beisa oryx, and elephants along the river.",
    image: "/images/explore-grevys-zebra.jpg",
  },
  {
    time: "19:45",
    label: "Nightfall",
    title: "Lantern light & stars",
    copy: "Dine on the veranda under vintage lanterns before the Milky Way blazes across one of Africa's darkest, clearest skies.",
    image: "/images/mayiana-veranda-night.jpg",
  },
];

const localAttractions = [
  {
    name: "Grevy’s Zebra",
    note: "Samburu Special Five",
    image: "/images/explore-grevys-zebra.jpg",
    desc: "The world's largest and most endangered zebra, native to northern Kenya's arid grasslands.",
  },
  {
    name: "Beisa Oryx",
    note: "Special Five Icon",
    image: "/images/explore-beisa-oryx.jpg",
    desc: "Striking antelope with long, rapier horns perfectly adapted to the hot Samburu terrain.",
  },
  {
    name: "Ewaso Nyiro River",
    note: "River of Brown Water",
    image: "/images/explore-riverbed-zebra.jpg",
    desc: "The vital lifeline running through Samburu, fringed with iconic doum palms and elephant crossings.",
  },
  {
    name: "Grant’s Gazelle",
    note: "Grace on the Plains",
    image: "/images/explore-grants-gazelle.jpg",
    desc: "Graceful herds grazing freely across the open golden scrubland just outside our gate.",
  },
  {
    name: "Samburu Hills",
    note: "Sacred Geology",
    image: "/images/explore-samburu-landscape.jpg",
    desc: "Dramatic volcanic outcrops and sacred peaks including Mount Ololokwe rising on the horizon.",
  },
];

export default function Home() {
  return (
    <>
      <ScrollProgress />

      {/* Hero Section */}
      <section className="hero">
        <Image
          src="/images/mayiana-hero-exterior.jpg"
          alt="Mayiana private luxury villa nestled in the Samburu savanna"
          fill
          priority
          className="hero-bg"
        />
        <div className="hero-sun"><SunMark /></div>
        <div className="vertical-tag">0.5104° N · 37.1612° E</div>
        <div className="hero-content">
          <p className="hero-kicker">Private Villa · Airbnb Accommodation · Northern Kenya</p>
          <h1>A sanctuary in the <em>savanna.</em></h1>
          <div className="hero-bottom">
            <p>
              Your secluded architectural home in Samburu. Complete privacy, spacious suites, panoramic verandas, and endless northern skies.
            </p>
            <div className="hero-stamp">
              <AnimalTrack />
              <span>Mayiana<br />Villa</span>
            </div>
            <a href="#welcome" className="hero-scroll" aria-label="Discover Mayiana">
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Decorative Trail Rail */}
      <div className="trail-rail">
        <div>
          PRIVATE VILLA RETREAT <i /> EXCLUSIVE USE <i /> SOLAR POWERED & STARLINK <i /> 
          SAMBURU HORIZONS <i /> PANORAMIC VERANDAS <i /> YOUR HOME IN THE WILD <i /> 
          PRIVATE VILLA RETREAT <i /> EXCLUSIVE USE <i /> SOLAR POWERED & STARLINK <i /> 
          SAMBURU HORIZONS
        </div>
      </div>

      {/* Welcome & Introduction */}
      <section className="section intro" id="welcome">
        <BeadLine />
        <div className="intro-grid">
          <Reveal className="intro-image">
            <Image
              src="/images/mayiana-living-grand.jpg"
              alt="Mayiana spacious high-ceiling living room lounge"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal className="intro-copy" delay={0.12}>
            <p className="eyebrow">Welcome to Mayiana</p>
            <h2>Not a crowded camp.<br />A <em>private home.</em></h2>
            <p>
              Mayiana means <em>blessing</em>. Tucked into the peaceful Samburu savanna, this multi-story architectural villa offers a rare luxury: complete seclusion, personal space, and the freedom to craft your own time.
            </p>
            <p>
              Whether you are an independent safari traveler, a family seeking tranquility, or remote creatives looking for inspiration, Mayiana is your private base. We provide the comfort, peace, and amenities; Samburu provides the adventure.
            </p>
            <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 24 }}>
              <Link href="/the-house" className="text-link">
                Explore the house & rooms <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact" className="button dark">
                Check Availability
              </Link>
            </div>
            <div className="stats">
              <div>
                <strong>100%</strong>
                <span>Exclusive Privacy</span>
              </div>
              <div>
                <strong>4+</strong>
                <span>Spacious Suites</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Solar & Starlink</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Residence Highlights */}
      <section className="section experiences">
        <BeadLine light />
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow light">The Residence</p>
            <h2>Thoughtful spaces,<br /><em>timeless views.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Designed to connect you with the savanna while offering modern sanctuary. Large sliding glass doors, cool tiled floors, and panoramic verandas frame the wild beauty of Samburu.
            </p>
          </Reveal>
        </div>
        <div className="experience-grid">
          {villaHighlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="experience-card">
                <span className="card-number">0{i + 1}</span>
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 900px) 100vw, 33vw" />
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p style={{ color: "#eee", fontSize: 13, marginTop: 8, lineHeight: 1.6 }}>{item.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Link href="/the-house" className="button light">
            Tour all rooms & amenities <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* Amenity Pill Strip */}
      <section className="section" style={{ background: "var(--paper)", paddingBlock: 60, borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 32, alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Sun size={24} color="var(--ember)" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>24/7 Solar Electricity & Backup</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <WifiHigh size={24} color="var(--ember)" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>High-Speed Starlink Wi-Fi</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Bed size={24} color="var(--ember)" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>King & Double Canopy Bedding</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShieldCheck size={24} color="var(--ember)" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>On-Site Caretaker & 24hr Security</span>
          </div>
        </div>
      </section>

      {/* A Day in the Villa */}
      <section className="day-story">
        <div className="day-story-head">
          <Reveal>
            <p className="eyebrow">Living at Mayiana</p>
            <h2>Follow your own<br /><em>natural rhythm.</em></h2>
          </Reveal>
          <Reveal>
            <p>
              No rigid bell schedules or shared tour groups. Sleep in late, cook at your leisure, work undisturbed, or head out for early morning wildlife viewing whenever the mood strikes.
            </p>
          </Reveal>
        </div>
        <div className="day-chapters">
          {dayChapters.map((chapter, i) => (
            <article className="day-chapter" key={chapter.time}>
              <div className="day-time">
                <span>0{i + 1}</span>
                <strong>{chapter.time}</strong>
                <small>{chapter.label}</small>
              </div>
              <Reveal className="day-image">
                <Image src={chapter.image} alt={chapter.title} fill sizes="(max-width: 900px) 100vw, 52vw" />
              </Reveal>
              <Reveal className="day-copy">
                <h3>{chapter.title}</h3>
                <p>{chapter.copy}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* Local Attractions / Explore Samburu Strip */}
      <section className="wildlife-section">
        <div className="wildlife-heading">
          <Reveal>
            <p className="eyebrow light">Things to do in Samburu</p>
            <h2>Nearby wildlife &<br /><em>local wonders.</em></h2>
          </Reveal>
          <p>We provide the home · Samburu provides the adventure</p>
        </div>
        <div className="wildlife-strip">
          {localAttractions.map((item, i) => (
            <article className="wildlife-card" key={item.name}>
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 78vw, 30vw" />
              <span>0{i + 1}</span>
              <div>
                <small>{item.note}</small>
                <h3>{item.name}</h3>
                <p style={{ color: "#d0d4cd", fontSize: 12, marginTop: 6, lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/explore-samburu" className="button light">
            Discover local attractions & activities <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* Philosophical Quote */}
      <section className="quote-section">
        <Reveal>
          <blockquote>“The luxury of Samburu isn’t excess. It’s silence, space, and a home that lets the wild in.”</blockquote>
          <p>The Mayiana Way · Northern Kenya</p>
        </Reveal>
      </section>

      {/* Rhythm Choice: Rest vs Explore */}
      <section className="section choose-rhythm">
        <div className="section-heading">
          <Reveal>
            <p className="eyebrow">Your stay, your choice</p>
            <h2>How will you<br /><em>spend your days?</em></h2>
          </Reveal>
          <Reveal>
            <p>
              Mayiana is equally suited for complete slow rest and as a private launching pad for exploring the rugged northern frontier.
            </p>
          </Reveal>
        </div>
        <div className="rhythm-grid">
          <Link href="/the-house" className="rhythm-card rhythm-slow">
            <Image src="/images/mayiana-balcony-chairs.jpg" alt="Relax on the Mayiana balcony" fill />
            <span>For the unhurried</span>
            <h3>Stay & unwind.</h3>
            <ArrowUpRight size={28} />
          </Link>
          <Link href="/explore-samburu" className="rhythm-card rhythm-adventure">
            <Image src="/images/explore-game-drive.jpg" alt="Explore Samburu wildlife and landscape" fill />
            <span>For the curious</span>
            <h3>Explore Samburu.</h3>
            <ArrowUpRight size={28} />
          </Link>
        </div>
      </section>

      {/* Seasons Section */}
      <section className="section seasons">
        <div className="seasons-orbit">
          <div className="season-center">
            <AnimalTrack />
            <span>Samburu<br />all year</span>
          </div>
          {[
            ["Jan – Mar", "Clear Skies", "Warm days, crystal nights, ideal wildlife viewing."],
            ["Apr – May", "Green Season", "Dramatic cloudscapes, lush plains, uncrowded solace."],
            ["Jun – Oct", "Dry Season", "Animals gather along the Ewaso Nyiro riverbed."],
            ["Nov – Dec", "Short Rains", "Flowering flora, vibrant birdlife, and cool breezes."],
          ].map((s, i) => (
            <Reveal className={`season season-${i + 1}`} key={s[0]} delay={i * 0.06}>
              <span>{s[0]}</span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Home Finale Booking CTA */}
      <section className="home-finale">
        <Image
          src="/images/mayiana-exterior-day.jpg"
          alt="Mayiana villa exterior in Samburu daylight"
          fill
        />
        <div className="home-finale-inner">
          <Reveal>
            <p className="eyebrow light">Your private escape</p>
            <h2>Ready to experience<br /><em>Mayiana?</em></h2>
            <p>
              Direct Airbnb and private bookings. Reserve the entire villa exclusively for your family or travel group, with on-site staff to ensure a seamless stay.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="button light">
                Request a reservation <ArrowUpRight size={15} />
              </Link>
              <Link href="/the-house" className="button" style={{ borderColor: "#fff", color: "#fff" }}>
                View rooms & facilities
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
