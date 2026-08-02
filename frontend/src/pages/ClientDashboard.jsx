import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";

export default function ClientDashboard() {
  const [opportunities, setOpportunities] = useState([]);
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [amount, setAmount] = useState({});

  const load = () => {
    api.get("/opportunities/mine").then((res) => setOpportunities(res.data));
  };
  useEffect(load, []);

  const viewApplicants = (opp) => {
    setSelectedOpp(opp);
    api.get(`/applications/opportunity/${opp._id}`).then((res) => setApplicants(res.data));
  };

  const updateStatus = async (appId, status) => {
    const payload = { status };
    if (status === "Hired") payload.agreedAmount = Number(amount[appId] || 0);
    await api.put(`/applications/${appId}/status`, payload);
    viewApplicants(selectedOpp);
  };

  const complete = async (appId) => {
    await api.put(`/applications/${appId}/complete`);
    viewApplicants(selectedOpp);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta mb-2">
            Client Dashboard
          </p>
          <h1 className="font-display text-4xl tracking-wide">YOUR POSTINGS</h1>
        </div>
        <Link
          to="/opportunities/new"
          className="bg-magenta text-inkdeep font-semibold px-5 py-2.5 rounded-full hover:bg-tangerine transition-colors"
        >
          + Post Opportunity
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {opportunities.length === 0 && (
            <p className="text-mute text-sm font-mono">No opportunities posted yet.</p>
          )}
          {opportunities.map((o) => (
            <button
              key={o._id}
              onClick={() => viewApplicants(o)}
              className={`w-full text-left border rounded-xl p-4 transition-colors ${
                selectedOpp?._id === o._id ? "border-tangerine" : "border-line hover:border-mute"
              }`}
            >
              <p className="text-paper font-medium">{o.title}</p>
              <p className="text-mute text-xs font-mono mt-1">
                {o.status} · ₦{o.budget?.toLocaleString()}
              </p>
            </button>
          ))}
        </div>

        <div>
          {selectedOpp ? (
            <div className="border border-line rounded-xl p-5">
              <h3 className="font-display text-lg tracking-wide mb-4">
                APPLICANTS — {selectedOpp.title}
              </h3>
              {applicants.length === 0 ? (
                <p className="text-mute text-sm font-mono">No applications yet.</p>
              ) : (
                <div className="space-y-4">
                  {applicants.map((a) => (
                    <div key={a._id} className="border-b border-line pb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-paper text-sm font-medium">
                            {a.creative?.professionalName}
                          </p>
                          <p className="text-mute text-xs font-mono">
                            {a.creative?.category} · ★ {a.creative?.ratingAvg?.toFixed(1) || "New"}
                          </p>
                        </div>
                        <span className="font-mono text-xs uppercase text-tangerine">{a.status}</span>
                      </div>
                      {a.message && <p className="text-mute text-sm mt-2">{a.message}</p>}

                      {a.status === "Pending" && (
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={() => updateStatus(a._id, "Shortlisted")}
                            className="text-xs border border-line px-3 py-1.5 rounded-full hover:border-tangerine"
                          >
                            Shortlist
                          </button>
                          <button
                            onClick={() => updateStatus(a._id, "Rejected")}
                            className="text-xs border border-line px-3 py-1.5 rounded-full hover:border-magenta"
                          >
                            Decline
                          </button>
                        </div>
                      )}

                      {a.status === "Shortlisted" && (
                        <div className="flex gap-2 mt-3 items-center">
                          <input
                            type="number"
                            placeholder="Agreed amount (₦)"
                            className="bg-inkdeep border border-line rounded-lg px-3 py-1.5 text-xs w-40"
                            value={amount[a._id] || ""}
                            onChange={(e) => setAmount({ ...amount, [a._id]: e.target.value })}
                          />
                          <button
                            onClick={() => updateStatus(a._id, "Hired")}
                            className="text-xs bg-tangerine text-inkdeep font-semibold px-3 py-1.5 rounded-full"
                          >
                            Hire
                          </button>
                        </div>
                      )}

                      {a.status === "Hired" && (
                        <div className="mt-3 text-xs font-mono text-mute">
                          Payout ₦{a.payout?.toLocaleString()} · Commission ₦
                          {a.commission?.toLocaleString()}
                          <button
                            onClick={() => complete(a._id)}
                            className="ml-3 text-xs bg-magenta text-inkdeep font-semibold px-3 py-1.5 rounded-full"
                          >
                            Mark Complete
                          </button>
                        </div>
                      )}

                      {a.status === "Completed" && (
                        <p className="mt-3 text-xs font-mono text-tangerine">Job complete — paid out.</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-mute text-sm font-mono">Select a posting to view applicants.</p>
          )}
        </div>
      </div>
    </div>
  );
}
