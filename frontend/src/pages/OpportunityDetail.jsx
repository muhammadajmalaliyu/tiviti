import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client.js";
import { useAuth } from "../api/AuthContext.jsx";

export default function OpportunityDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [opp, setOpp] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get(`/opportunities/${id}`).then((res) => setOpp(res.data));
  }, [id]);

  const apply = async (e) => {
    e.preventDefault();
    try {
      await api.post("/applications", { opportunityId: id, message });
      setStatus("Application submitted.");
    } catch (err) {
      setStatus(err.response?.data?.message || "Could not apply.");
    }
  };

  if (!opp) return <p className="max-w-3xl mx-auto px-6 py-16 text-mute font-mono text-sm">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <span className="font-mono text-xs uppercase tracking-wider text-magenta">{opp.category}</span>
      <h1 className="font-display text-4xl tracking-wide mt-2 mb-4">{opp.title}</h1>

      <div className="flex flex-wrap gap-6 font-mono text-sm text-mute mb-8">
        <span className="text-tangerine">₦{opp.budget?.toLocaleString()}</span>
        <span>{opp.remote ? "Remote" : opp.location}</span>
        <span>Deadline {new Date(opp.deadline).toLocaleDateString()}</span>
        <span>{opp.duration}</span>
      </div>

      <p className="text-paper leading-relaxed mb-8 whitespace-pre-wrap">{opp.description}</p>

      <div className="border border-line rounded-xl p-5 mb-8">
        <h3 className="font-display text-lg tracking-wide mb-3">REQUIREMENTS</h3>
        <ul className="text-sm text-mute space-y-1 font-mono">
          <li>Gender: {opp.requirements?.gender || "Any"}</li>
          {opp.requirements?.ageRange && <li>Age range: {opp.requirements.ageRange}</li>}
          {opp.requirements?.languages?.length > 0 && (
            <li>Languages: {opp.requirements.languages.join(", ")}</li>
          )}
          {opp.requirements?.skills?.length > 0 && (
            <li>Skills: {opp.requirements.skills.join(", ")}</li>
          )}
        </ul>
      </div>

      {user?.role === "creative" && (
        <form onSubmit={apply} className="space-y-3">
          <textarea
            placeholder="Say a bit about why you're a fit for this (optional)"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            className="bg-magenta text-inkdeep font-semibold px-6 py-3 rounded-full hover:bg-tangerine transition-colors"
          >
            Apply for This Gig
          </button>
          {status && <p className="text-sm text-tangerine">{status}</p>}
        </form>
      )}
      {!user && <p className="text-mute text-sm">Sign in as a creative to apply.</p>}
    </div>
  );
}
