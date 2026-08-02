import { useEffect, useState } from "react";
import api from "../api/client.js";
import OpportunityCard from "../components/OpportunityCard.jsx";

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

export default function OpportunityBoard() {
  const [opps, setOpps] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== "All") params.category = category;
    api
      .get("/opportunities", { params })
      .then((res) => setOpps(res.data))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta mb-3">
        Opportunity Board
      </p>
      <h1 className="font-display text-4xl tracking-wide mb-8">OPEN CALLS</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-xs font-mono uppercase px-3 py-1.5 rounded-full border transition-colors ${
              category === c
                ? "bg-magenta border-magenta text-inkdeep"
                : "border-line text-mute hover:border-tangerine"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-mute font-mono text-sm">Loading opportunities...</p>
      ) : opps.length === 0 ? (
        <p className="text-mute font-mono text-sm">No open calls in this category yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {opps.map((o) => (
            <OpportunityCard key={o._id} opp={o} />
          ))}
        </div>
      )}
    </div>
  );
}
