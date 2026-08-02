import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function CreativeDashboard() {
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(null);
  const [saved, setSaved] = useState(false);
  const [portfolioItem, setPortfolioItem] = useState({ type: "images", url: "", caption: "" });

  const load = () => {
    api.get("/creatives/me").then((res) => {
      setProfile(res.data);
      setForm({
        professionalName: res.data.professionalName || "",
        bio: res.data.bio || "",
        location: res.data.location || "",
        languages: (res.data.languages || []).join(", "),
        skills: (res.data.skills || []).join(", "),
        yearsExperience: res.data.yearsExperience || 0,
        availability: res.data.availability,
      });
    });
    api.get("/applications/me").then((res) => setApplications(res.data));
  };

  useEffect(load, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      languages: form.languages.split(",").map((s) => s.trim()).filter(Boolean),
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      yearsExperience: Number(form.yearsExperience),
    };
    await api.put("/creatives/me", payload);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    load();
  };

  const addPortfolio = async (e) => {
    e.preventDefault();
    if (!portfolioItem.url) return;
    await api.post("/creatives/me/portfolio", portfolioItem);
    setPortfolioItem({ type: "images", url: "", caption: "" });
    load();
  };

  if (!profile || !form)
    return <p className="max-w-4xl mx-auto px-6 py-16 text-mute font-mono text-sm">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-tangerine mb-2">
        Creative Dashboard
      </p>
      <h1 className="font-display text-4xl tracking-wide mb-8">
        {profile.professionalName || "Your Creative Card"}
      </h1>

      {/* Wallet */}
      <div className="grid grid-cols-3 gap-4 mb-10 font-mono text-sm text-center">
        <div className="border border-line rounded-lg py-4">
          <p className="text-tangerine text-xl">₦{profile.wallet.totalEarned.toLocaleString()}</p>
          <p className="text-mute text-xs mt-1">Total Earned</p>
        </div>
        <div className="border border-line rounded-lg py-4">
          <p className="text-mute text-xl">₦{profile.wallet.totalFees.toLocaleString()}</p>
          <p className="text-mute text-xs mt-1">TIVITI Fees</p>
        </div>
        <div className="border border-line rounded-lg py-4">
          <p className="text-magenta text-xl stamp inline-block px-2">{profile.verification.level}</p>
          <p className="text-mute text-xs mt-1 mt-2">Verification</p>
        </div>
      </div>

      {/* Profile form */}
      <div className="border border-line rounded-xl p-6 mb-10">
        <h2 className="font-display text-xl tracking-wide mb-4">EDIT PROFILE</h2>
        <form onSubmit={saveProfile} className="space-y-3">
          <input
            placeholder="Professional name"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.professionalName}
            onChange={(e) => setForm({ ...form, professionalName: e.target.value })}
          />
          <textarea
            placeholder="Bio"
            rows={3}
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Location"
              className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <input
              type="number"
              placeholder="Years of experience"
              className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
              value={form.yearsExperience}
              onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
            />
          </div>
          <input
            placeholder="Languages (comma-separated)"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.languages}
            onChange={(e) => setForm({ ...form, languages: e.target.value })}
          />
          <input
            placeholder="Skills (comma-separated)"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
          <label className="flex items-center gap-2 text-sm text-mute">
            <input
              type="checkbox"
              checked={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.checked })}
            />
            Available for work
          </label>
          <button className="bg-magenta text-inkdeep font-semibold px-6 py-2.5 rounded-full hover:bg-tangerine transition-colors">
            Save Profile
          </button>
          {saved && <span className="text-tangerine text-sm ml-3">Saved.</span>}
        </form>
      </div>

      {/* Portfolio */}
      <div className="border border-line rounded-xl p-6 mb-10">
        <h2 className="font-display text-xl tracking-wide mb-4">ADD TO PORTFOLIO</h2>
        <form onSubmit={addPortfolio} className="flex flex-wrap gap-3">
          <select
            className="bg-inkdeep border border-line rounded-lg px-3 py-2 text-sm"
            value={portfolioItem.type}
            onChange={(e) => setPortfolioItem({ ...portfolioItem, type: e.target.value })}
          >
            <option value="images">Image</option>
            <option value="videos">Video</option>
            <option value="voiceSamples">Voice Sample</option>
          </select>
          <input
            placeholder="File URL"
            className="flex-1 min-w-[200px] bg-inkdeep border border-line rounded-lg px-3 py-2 text-sm"
            value={portfolioItem.url}
            onChange={(e) => setPortfolioItem({ ...portfolioItem, url: e.target.value })}
          />
          <input
            placeholder="Caption"
            className="bg-inkdeep border border-line rounded-lg px-3 py-2 text-sm"
            value={portfolioItem.caption}
            onChange={(e) => setPortfolioItem({ ...portfolioItem, caption: e.target.value })}
          />
          <button className="bg-line text-paper px-4 py-2 rounded-lg text-sm hover:bg-tangerine hover:text-inkdeep transition-colors">
            Add
          </button>
        </form>
        <p className="text-mute text-xs mt-3">
          Paste a hosted file URL (e.g. from Cloudinary, Google Drive, or your own site).
        </p>
      </div>

      {/* Applications */}
      <div className="border border-line rounded-xl p-6">
        <h2 className="font-display text-xl tracking-wide mb-4">MY APPLICATIONS</h2>
        {applications.length === 0 ? (
          <p className="text-mute text-sm font-mono">No applications yet — browse the Opportunity Board.</p>
        ) : (
          <div className="space-y-3">
            {applications.map((a) => (
              <div key={a._id} className="flex items-center justify-between border-b border-line pb-3">
                <div>
                  <p className="text-paper text-sm font-medium">{a.opportunity?.title}</p>
                  <p className="text-mute text-xs font-mono mt-0.5">
                    {a.opportunity?.category} · ₦{a.opportunity?.budget?.toLocaleString()}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase text-tangerine">{a.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
