import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    // No backend endpoint for this yet — routes to a mailto as a stand-in
    // until a proper contact-message API is wired up.
    window.location.href = `mailto:hello@tiviti.africa?subject=Message from ${encodeURIComponent(
      form.name
    )}&body=${encodeURIComponent(form.message + "\n\nReply to: " + form.email)}`;
    setSent(true);
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta mb-3">
        Get in Touch
      </p>
      <h1 className="font-display text-4xl tracking-wide mb-4">CONTACT TIVITI</h1>
      <p className="text-mute mb-8">
        Questions about a gig, a profile, or partnering with us — reach out.
      </p>

      <form onSubmit={submit} className="space-y-4">
        <input
          required
          placeholder="Your name"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          type="email"
          placeholder="Your email"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <textarea
          required
          rows={5}
          placeholder="Your message"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <button
          type="submit"
          className="bg-brand-gradient text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Send Message
        </button>
        {sent && (
          <p className="text-mute text-sm">
            Opening your email client to send this — if nothing happened, email us
            directly at hello@tiviti.africa.
          </p>
        )}
      </form>
    </div>
  );
}
