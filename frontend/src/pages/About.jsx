import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta mb-3">
        About TIVITI
      </p>
      <h1 className="font-display text-4xl tracking-wide mb-8">
        THE BRIDGE BETWEEN TALENT AND OPPORTUNITY
      </h1>

      <div className="h-1 w-32 bg-brand-gradient rounded-full mb-8" />

      <p className="text-paper leading-relaxed mb-6">
        Across Africa, thousands of voice-over artists, models, actors and
        creative professionals complete training only to spend months — or
        years — without a single paid job. It isn't a talent problem. It's an
        access problem.
      </p>
      <p className="text-paper leading-relaxed mb-6">
        Meanwhile, businesses, agencies and brands are constantly looking for
        creative talent — and today, most of that search still happens
        informally, through WhatsApp and personal networks.
      </p>
      <p className="text-paper leading-relaxed mb-6">
        TIVITI turns that informal flow into infrastructure: a place where
        creatives build a professional Creative Card, get discovered, and get
        hired — and where clients can find verified talent without endless
        searching.
      </p>

      <div className="grid md:grid-cols-3 gap-6 my-10 font-mono text-sm">
        <div className="border-t border-line pt-4">
          <p className="text-tangerine text-3xl mb-2">10%</p>
          <p className="text-mute">
            Our only commission — earned only when a creative gets paid.
          </p>
        </div>
        <div className="border-t border-line pt-4">
          <p className="text-magenta text-3xl mb-2">0</p>
          <p className="text-mute">Listing fees or subscriptions, ever.</p>
        </div>
        <div className="border-t border-line pt-4">
          <p className="text-sky text-3xl mb-2">1</p>
          <p className="text-mute">
            Mission: connect creative talent to real, paid opportunity.
          </p>
        </div>
      </div>

      <h2 className="font-display text-2xl tracking-wide mt-12 mb-4">OUR PHILOSOPHY</h2>
      <p className="text-paper leading-relaxed mb-6">
        Talent should not have to know the right person before it gets an
        opportunity. Clients shouldn't have to ask around for "someone who
        knows a good voice-over artist." That's what TIVITI is built to fix.
      </p>

      <div className="flex flex-wrap gap-4 mt-10">
        <Link
          to="/register?role=creative"
          className="bg-brand-gradient text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Join as a Creative
        </Link>
        <Link
          to="/contact"
          className="border border-line text-paper font-semibold px-6 py-3 rounded-full hover:border-tangerine transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
