import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Reveal } from "@/components/reveal";
import { AnimalTrack, BeadLine, SunMark } from "@/components/safari-motifs";
import { ScrollProgress } from "@/components/scroll-progress";

const experiences = [
  { image: "/images/lion.jpg", tag: "Samburu National Reserve", title: "Untamed encounters" },
  { image: "/images/sunset.jpg", tag: "Private sundowners", title: "Golden silence" },
  { image: "/images/springboks.jpg", tag: "Walk with local guides", title: "Closer to the wild" },
];

const dayChapters = [
  { time: "05:42", label: "Dawn", title: "The bush wakes first", copy: "Coffee in hand, follow fresh tracks into the cool blue morning before the rest of the world stirs.", image: "/images/car-3.jpg" },
  { time: "10:15", label: "Late morning", title: "Meet the north", copy: "Spend time with community-led conservation stories and the remarkable wildlife of Northern Kenya.", image: "/images/springboks.jpg" },
  { time: "13:30", label: "Midday", title: "Lunch without walls", copy: "A table beneath an acacia, a river nearby, and nowhere else you are expected to be.", image: "/images/hippos.jpg" },
  { time: "18:21", label: "Golden hour", title: "Stay for the silence", copy: "Watch the land turn copper over a fireside sundowner as the first stars find the sky.", image: "/images/sunset.jpg" },
];

const wildGallery = [
  { name: "Lion", note: "The patient hunter", image: "/images/lion.jpg" },
  { name: "Grevy’s zebra", note: "Northern Kenya icon", image: "/images/zebra-eye.jpg" },
  { name: "Impala", note: "Grace in motion", image: "/images/impala.jpg" },
  { name: "Crocodile", note: "Keeper of the river", image: "/images/croc.jpg" },
  { name: "Springbok", note: "Life on the plains", image: "/images/springboks-side.jpg" },
];

export default function Home() {
  return <>
    <ScrollProgress />
    <section className="hero">
      <Image src="/images/car-hero.jpg" alt="Safari vehicle crossing the Samburu landscape" fill priority className="hero-bg" />
      <div className="hero-sun"><SunMark /></div>
      <div className="vertical-tag">0.5104° N — 37.1612° E</div>
      <div className="hero-content">
        <p className="hero-kicker">Private journeys · Northern Kenya</p>
        <h1>Follow the <em>wild.</em></h1>
        <div className="hero-bottom"><p>Travel slowly. Feel deeply. Discover Samburu through the people who call it home.</p><div className="hero-stamp"><AnimalTrack/><span>Born in<br/>the north</span></div><a href="#discover" className="hero-scroll" aria-label="Discover more"><ArrowDown size={18}/></a></div>
      </div>
    </section>
    <div className="trail-rail"><div>ELEPHANT COUNTRY <i/> RED EARTH <i/> ENDLESS SKIES <i/> SAMBURU STORIES <i/> ELEPHANT COUNTRY <i/> RED EARTH <i/> ENDLESS SKIES <i/> SAMBURU STORIES</div></div>

    <section className="section intro" id="discover"><BeadLine/><div className="intro-grid">
      <Reveal className="intro-image"><Image src="/images/zebra-eye.jpg" alt="The eye and markings of a Samburu zebra" fill sizes="(max-width: 900px) 100vw, 50vw" /></Reveal>
      <Reveal className="intro-copy" delay={.12}><p className="eyebrow">This is Maiyana</p><h2>Not a tour.<br/>A <em>homecoming.</em></h2><p>Maiyana means blessing. Ours is an invitation into a land of ochre horizons, rare wildlife and generous stories — experienced with intimacy, intention and the freedom to linger.</p><Link href="/about" className="text-link">Our philosophy <ArrowUpRight size={15}/></Link><div className="stats"><div><strong>100%</strong><span>Locally rooted</span></div><div><strong>12</strong><span>Signature moments</span></div><div><strong>∞</strong><span>Ways to wander</span></div></div></Reveal>
    </div></section>

    <section className="section experiences"><BeadLine light/><div className="section-heading"><Reveal><p className="eyebrow light">Ways to feel alive</p><h2>Made of<br/><em>moments.</em></h2></Reveal><Reveal delay={.1}><p>From the hush before a lion appears to stories shared around a fire, every day is shaped by curiosity rather than a checklist.</p></Reveal></div><div className="experience-grid">{experiences.map((item,i)=><Reveal key={item.title} delay={i*.08}><article className="experience-card"><span className="card-number">0{i+1}</span><Image src={item.image} alt={item.title} fill sizes="(max-width: 900px) 100vw, 33vw"/><div><span>{item.tag}</span><h3>{item.title}</h3></div></article></Reveal>)}</div></section>

    <section className="day-story"><div className="day-story-head"><Reveal><p className="eyebrow">One remarkable day</p><h2>From first light<br/>to <em>firelight.</em></h2></Reveal><Reveal><p>No rigid schedules. Just a natural rhythm, shaped by wildlife, weather and whatever captures your imagination.</p></Reveal></div><div className="day-chapters">{dayChapters.map((chapter,i)=><article className="day-chapter" key={chapter.time}><div className="day-time"><span>0{i+1}</span><strong>{chapter.time}</strong><small>{chapter.label}</small></div><Reveal className="day-image"><Image src={chapter.image} alt={chapter.title} fill sizes="(max-width: 900px) 100vw, 52vw"/></Reveal><Reveal className="day-copy"><h3>{chapter.title}</h3><p>{chapter.copy}</p></Reveal></article>)}</div></section>

    <section className="wildlife-section"><div className="wildlife-heading"><Reveal><p className="eyebrow light">Meet your neighbours</p><h2>The wild has<br/><em>many faces.</em></h2></Reveal><p>Drag, scroll, or simply wander through.</p></div><div className="wildlife-strip">{wildGallery.map((animal,i)=><article className="wildlife-card" key={animal.name}><Image src={animal.image} alt={animal.name} fill sizes="(max-width: 700px) 78vw, 30vw"/><span>0{i+1}</span><div><small>{animal.note}</small><h3>{animal.name}</h3></div></article>)}</div></section>

    <section className="quote-section"><Reveal><blockquote>“You don’t visit Samburu. You let it change the way you see.”</blockquote><p>The Maiyana way</p></Reveal></section>

    <section className="section choose-rhythm"><div className="section-heading"><Reveal><p className="eyebrow">Choose your rhythm</p><h2>How do you<br/><em>want to feel?</em></h2></Reveal><Reveal><p>Climb, listen, celebrate, rest. Build a journey around the energy you want to bring home.</p></Reveal></div><div className="rhythm-grid"><Link href="/packages#builder" className="rhythm-card rhythm-adventure"><Image src="/images/car-2.jpg" alt="Adventure through Samburu" fill/><span>For the curious</span><h3>Go further.</h3><ArrowUpRight size={28}/></Link><Link href="/packages#builder" className="rhythm-card rhythm-slow"><Image src="/images/sunset.jpg" alt="Slow evening in Samburu" fill/><span>For the unhurried</span><h3>Stay longer.</h3><ArrowUpRight size={28}/></Link></div></section>

    <section className="section seasons"><div className="seasons-orbit"><div className="season-center"><AnimalTrack/><span>Samburu<br/>all year</span></div>{[["Jan–Mar","Clear skies","Brilliant wildlife viewing"],["Apr–May","Green season","Dramatic skies, fewer travellers"],["Jun–Oct","Dry season","Wildlife gathers by the river"],["Nov–Dec","Short rains","New life across the plains"]].map((s,i)=><Reveal className={`season season-${i+1}`} key={s[0]} delay={i*.06}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></Reveal>)}</div></section>

    <section className="section journeys"><div className="section-heading"><Reveal><p className="eyebrow">Signature journeys</p><h2>Your story,<br/><em>beautifully untamed.</em></h2></Reveal><Reveal><p>Choose a considered starting point, then make it entirely yours. Every journey is private, flexible and paced around you.</p></Reveal></div>{[
      ["01","The Samburu Soul","Wildlife, culture & slow luxury","5 nights · from $2,480"],
      ["02","Under Northern Stars","Camping, stargazing & wild mornings","4 nights · from $1,890"],
      ["03","Mountain & Memory","Mt. Ololokwe, Reteti & village life","6 nights · from $3,150"],
    ].map((j)=><Link href="/packages" className="journey-row" key={j[0]}><span>{j[0]}</span><h3>{j[1]}</h3><p>{j[2]}</p><div className="meta">{j[3]}</div></Link>)}<div style={{marginTop:40}}><Link href="/packages" className="button dark">Explore all journeys <ArrowUpRight size={15}/></Link></div></section>

    <section className="home-finale"><Image src="/images/springboks-side.jpg" alt="Wildlife crossing the Samburu plains" fill/><div className="home-finale-inner"><Reveal><p className="eyebrow light">Your turn</p><h2>Come back with<br/>a <em>wilder story.</em></h2><p>Tell us what you dream about. We’ll take care of the road, the room, the meals and every beautiful detail in between.</p><Link href="/contact" className="button light">Start planning <ArrowUpRight size={15}/></Link></Reveal></div></section>
  </>;
}
