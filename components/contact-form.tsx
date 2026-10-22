"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    guests: "2 guests",
    preference: "Entire Villa (Exclusive Use)",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      {sent ? (
        <div className="success" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <CheckCircle size={28} color="var(--forest)" weight="fill" />
          <div>
            <strong>Thank you — your booking inquiry has been received!</strong>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#444" }}>
              The Mayiana host will get back to you within 24 hours with availability and booking confirmation.
            </p>
          </div>
        </div>
      ) : null}

      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            required
            placeholder="Sarah & David"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            required
            placeholder="sarah@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input
            id="phone"
            type="tel"
            placeholder="+254 712 345 678"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="dates">Proposed Dates</label>
          <input
            id="dates"
            placeholder="e.g. Nov 14 – Nov 18, 2026"
            value={formData.dates}
            onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="guests">Number of Guests</label>
          <select
            id="guests"
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
          >
            <option value="1 guest">1 guest</option>
            <option value="2 guests">2 guests</option>
            <option value="3-4 guests">3–4 guests</option>
            <option value="5-8 guests">5–8 guests (Full House)</option>
            <option value="8+ guests">8+ guests / Group retreat</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="preference">Booking Type</label>
          <select
            id="preference"
            value={formData.preference}
            onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
          >
            <option value="Entire Villa (Exclusive Use)">Entire Villa (Exclusive Use)</option>
            <option value="Master Suite Only">Master Suite (Couple Stay)</option>
            <option value="Workation / Long Stay">Workation / Extended Stay</option>
            <option value="Self-catering with Chef">Self-catering with Chef</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Special Requests or Questions</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your trip, any dietary preferences, transportation needs, or activities you'd like local recommendations for..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <button className="button dark" type="submit">
        Request Reservation <ArrowUpRight size={15}/>
      </button>
      <p style={{ marginTop: 14, fontSize: 11, color: "#777" }}>
        Direct booking request · No upfront payment required · Instant host coordination
      </p>
    </form>
  );
}
