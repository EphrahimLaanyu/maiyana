import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { MapPin } from "@phosphor-icons/react/dist/ssr/MapPin";
import { Airplane } from "@phosphor-icons/react/dist/ssr/Airplane";
import { Car } from "@phosphor-icons/react/dist/ssr/Car";
import { Clock } from "@phosphor-icons/react/dist/ssr/Clock";

export const metadata: Metadata = {
  title: "Book Your Stay & Contact",
  description: "Reserve your private stay at Mayiana Villa in Samburu, Kenya. Simple booking inquiry form, host contact details, location map, and arrival directions.",
};

export default function Contact() {
  return (
    <>
      <section className="contact-wrap">
        <div className="contact-info">
          <p className="eyebrow light">Reservations & Inquiries</p>
          <h1>Book your<br />private stay at<br /><em>Mayiana.</em></h1>
          <p>
            Whether planning a family safari vacation, a peaceful couple getaway, or a remote work retreat, Mayiana offers an exclusive private sanctuary in the Samburu savanna.
          </p>

          <div className="contact-details">
            <span>Direct Email</span>
            <a href="mailto:hello@mayianasamburu.com">hello@mayiana<br />samburu.com</a>

            <span>Call / WhatsApp</span>
            <a href="tel:+254700000000">+254 700 000 000</a>

            <span>Property Location</span>
            <p>
              Samburu County<br />
              Northern Kenya<br />
              <small style={{ fontSize: 13, color: "#cbd0c5" }}>GPS: 0.5104° N · 37.1612° E</small>
            </p>
          </div>

          <div style={{ marginTop: 40, borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 30 }}>
            <span style={{ textTransform: "uppercase", fontSize: 9, letterSpacing: "0.18em", color: "#9fa497", display: "block", marginBottom: 12 }}>
              Stay Policies
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontSize: 12, color: "#d2d6cd" }}>
              <div>
                <strong style={{ display: "block", color: "#fff", marginBottom: 4 }}>Check-in / Out</strong>
                Check-in: 14:00<br />Check-out: 10:30
              </div>
              <div>
                <strong style={{ display: "block", color: "#fff", marginBottom: 4 }}>Rental Type</strong>
                Exclusive entire villa or private master suite
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <p className="eyebrow">Booking Inquiry</p>
          <h2>Tell us about your trip.</h2>
          <ContactForm />
        </div>
      </section>

      {/* Location Map & Arrival Directions */}
      <section className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--line)" }}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Getting Here</p>
            <h2>Location &<br /><em>directions.</em></h2>
          </div>
          <div>
            <p>
              Mayiana is situated in Samburu County, conveniently accessible by road from Nairobi and via daily scheduled flights to northern Kenya airstrips.
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, alignItems: "start" }}>
          {/* Stylized Interactive Map Card */}
          <div
            style={{
              background: "var(--cream)",
              borderRadius: 24,
              padding: 40,
              border: "1px solid var(--line)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "var(--ember)", color: "#fff", display: "grid", placeItems: "center" }}>
                <MapPin size={22} weight="fill" />
              </div>
              <div>
                <h3 style={{ fontSize: 24, margin: 0 }}>Mayiana Private Villa</h3>
                <span style={{ fontSize: 12, color: "#666" }}>Samburu County, Northern Kenya</span>
              </div>
            </div>

            {/* Stylized Visual Map Representation */}
            <div
              style={{
                height: 320,
                background: "linear-gradient(135deg, #e7dbc5, #ebd9be)",
                borderRadius: 16,
                border: "1px dashed rgba(60,40,20,0.25)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: 24,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "var(--forest)",
                  color: "var(--sun)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 22,
                  fontWeight: "bold",
                  boxShadow: "0 0 0 10px rgba(36,55,39,0.15)",
                  marginBottom: 16,
                }}
              >
                M
              </div>
              <h4 style={{ fontSize: 20, margin: "0 0 6px" }}>Mayiana Villa Sanctuary</h4>
              <p style={{ fontSize: 12, color: "#685b4b", maxWidth: 300, margin: 0 }}>
                0.5104° N · 37.1612° E · Elevation 900m<br />
                Near Samburu National Reserve & Archer’s Post
              </p>
              <a
                href="https://maps.google.com/?q=Samburu+County+Kenya"
                target="_blank"
                rel="noopener noreferrer"
                className="button dark"
                style={{ marginTop: 20, fontSize: 10, padding: "10px 18px" }}
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

          {/* Transportation Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ background: "#fff", padding: 28, borderRadius: 20, border: "1px solid var(--line)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <Airplane size={24} color="var(--ember)" />
                <h4 style={{ fontSize: 18, margin: 0 }}>By Air (Scheduled & Charter Flights)</h4>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                Daily scheduled 50-minute flights operate from Wilson Airport (Nairobi) directly to Samburu/Buffalo Springs or Kalama Airstrip. Our caretaker can arrange for trusted local driver pickups.
              </p>
            </div>

            <div style={{ background: "#fff", padding: 28, borderRadius: 20, border: "1px solid var(--line)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <Car size={24} color="var(--ember)" />
                <h4 style={{ fontSize: 18, margin: 0 }}>By Road (Self-Drive from Nairobi)</h4>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                A scenic 5 to 6-hour drive on smooth paved tarmac highway via Thika, Nanyuki (crossing the Equator), and Isiolo into Samburu. A 4×4 vehicle is recommended for local park exploration.
              </p>
            </div>

            <div style={{ background: "#fff", padding: 28, borderRadius: 20, border: "1px solid var(--line)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <Clock size={24} color="var(--ember)" />
                <h4 style={{ fontSize: 18, margin: 0 }}>Self-Catering & Chef Support</h4>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", margin: 0 }}>
                You are welcome to bring your own groceries for full self-catering. Fresh produce can also be picked up in Nanyuki or Isiolo on the way up. Local cook support can be arranged upon request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
