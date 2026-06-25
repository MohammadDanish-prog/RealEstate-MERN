import { useState } from "react";
import Seo from "../components/Seo.jsx";
import { leadApi } from "../api/services.js";

export function About() {
  return (
    <>
      <Seo title="About Us" description="Learn about Perfect Buildwell's mission to build trust and create opportunities in Indian real estate." canonicalPath="/about" />
      <div className="container-xl py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-4">About Perfect Build Well</h1>
        <p className="text-gray-600 mb-4">
          Perfect Build Well is India's trusted, end-to-end real estate partner — built on trust, transparency, and a deep
          commitment to our clients. We connect buyers, sellers, and investors with verified properties across the country.
        </p>
        <p className="text-gray-600">
          Our team of dedicated advisors works with you at every step — from shortlisting to registration — ensuring a
          stress-free experience backed by zero fake listings and transparent paperwork.
        </p>
      </div>
    </>
  );
}

export function Services() {
  const services = ["Buy Property", "Sell Property", "Rent Property", "Investment Advisory", "Legal Assistance"];
  return (
    <>
      <Seo title="Our Services" description="Buying, selling, renting, investment advisory and legal assistance services from Perfect Buildwell." canonicalPath="/services" />
      <div className="container-xl py-16">
        <h1 className="text-3xl font-bold mb-8">Our Services</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s} className="card p-6">
              <h3 className="font-semibold mb-2">{s}</h3>
              <p className="text-sm text-gray-500">
                End-to-end support from our expert advisory team, tailored to your goals.
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Projects() {
  return (
    <>
      <Seo title="Projects" description="Explore ongoing and completed real estate projects by Perfect Buildwell across India." canonicalPath="/projects" />
      <div className="container-xl py-16">
        <h1 className="text-3xl font-bold mb-4">Our Projects</h1>
        <p className="text-gray-600">Browse our curated property listings on the Properties page to explore live projects.</p>
      </div>
    </>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await leadApi.create({ ...form, source: "contact_page" });
      setSent(true);
    } catch {
      alert("Something went wrong, please try again.");
    }
  };

  return (
    <>
      <Seo title="Contact Us" description="Get in touch with Perfect Buildwell's real estate advisors for buying, selling or renting property." canonicalPath="/contact" />
      <div className="container-xl py-16 max-w-lg">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
        {sent ? (
          <p className="text-brand-700 font-medium">Thanks for reaching out! Our team will contact you shortly.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            <input required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            <input placeholder="Email (optional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            <textarea placeholder="Tell us what you're looking for..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2" rows={4} />
            <button type="submit" className="btn-primary w-full py-3">Send Message</button>
          </form>
        )}
      </div>
    </>
  );
}
