import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { PackageBuilder } from "@/components/package-builder";
import { Reveal } from "@/components/reveal";
import { BeadLine } from "@/components/safari-motifs";

export const metadata: Metadata = { title: "Journeys" };

const packages = [
  { title: "Samburu Soul", days: "6 days / 5 nights", type: "Signature", price: "2,480", image: "/images/lion.jpg", copy: "Private game drives, Reteti, village stories and sundowners made for two." },
  { title: "Northern Stars", days: "5 days / 4 nights", type: "Adventure", price: "1,890", image: "/images/sunset.jpg", copy: "Wild camping, bush dining and unhurried nights beneath the Milky Way." },
  { title: "Mountain & Memory", days: "7 days / 6 nights", type: "Immersive", price: "3,150", image: "/images/springboks-side.jpg", copy: "Mt. Ololokwe, Buffalo Springs and a deeper immersion into Samburu life." },
];

export default function Packages() {
  return <>
    <section className="packages-hero"><div><p className="eyebrow light">Private journeys</p><h1>Go where<br/><em>wonder leads.</em></h1></div><p>Start with one of our signature journeys or build something entirely your own. Transport, beautiful rooms, meals and expert local guiding are woven in.</p></section>
    <section className="section" style={{ background: "var(--cream)" }}><BeadLine/><div className="section-heading"><Reveal><p className="eyebrow">Curated beginnings</p><h2>Signature<br/><em>journeys.</em></h2></Reveal><Reveal><p>Thoughtfully balanced itineraries for first-time wonder and returning curiosity. Every detail can be adapted to you.</p></Reveal></div><div className="preset-grid">{packages.map((p, i) => <Reveal key={p.title} delay={i * .08}><article className="preset"><div className="preset-image"><Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 33vw"/></div><div className="preset-body"><div className="preset-top"><span>{p.type}</span><span>{p.days}</span></div><h3>{p.title}</h3><p>{p.copy}</p><div className="preset-foot"><div><span>From / person</span><strong>${p.price}</strong></div><a href="#builder" aria-label={`Customize ${p.title}`}><button><ArrowUpRight size={18}/></button></a></div></div></article></Reveal>)}</div></section>
    <PackageBuilder/>
  </>;
}
