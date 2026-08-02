import { useEffect, useState } from "react";
import api from "../api/client.js";
import CreativeCard from "../components/CreativeCard.jsx";

const CATEGORIES = [
  "All",
  "Voice-over",
  "Modelling",
  "Acting",
  "Presenting",
  "Photography",
  "Videography",
  "Content Creation",
];

export default function TalentBoard() {
  const [creatives, setCreatives] = useState([]);
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== "All") params.category = category;
    if (q) params.q = q;
    const t = setTimeout(() => {
      api
        .get("/creatives", { params })
        .then((res) => setCreatives(res.data))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [category, q]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-tangerine mb-3">Find Talent</p>
      <h1 className="font-display text-4xl tracking-wide mb-8">TALENT INDEX</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          placeholder="Search by name, skill or bio..."
          className="flex-1 bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-xs font-mono uppercase px-3 py-1.5 rounded-full border transition-colors ${
              category === c
                ? "bg-tangerine border-tangerine text-inkdeep"
                : "border-line text-mute hover:border-tangerine"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-mute font-mono text-sm">Loading talent...</p>
      ) : creatives.length === 0 ? (
        <p className="text-mute font-mono text-sm">No creatives match yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {creatives.map((c) => (
            <CreativeCard key={c._id} profile={c} />
          ))}
        </div>
      )}
    </div>
  );
}
