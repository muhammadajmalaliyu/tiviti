import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";

const LEVELS = ["Registered", "Verified", "Pro", "Recommended"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [creatives, setCreatives] = useState([]);
  const [applications, setApplications] = useState([]);
  const [opportunities, setOpportunities] = useState([]);

  const load = () => {
    api.get("/admin/stats").then((res) => setStats(res.data));
    api.get("/admin/creatives").then((res) => setCreatives(res.data));
    api.get("/admin/applications", { params: { status: "Hired" } }).then((res) =>
      setApplications(res.data)
    );
    api.get("/admin/opportunities").then((res) => setOpportunities(res.data));
  };
  useEffect(load, []);

  const setLevel = async (id, level) => {
    await api.put(`/admin/creatives/${id}/verify`, { level });
    load();
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-tangerine mb-2">Admin</p>
          <h1 className="font-display text-4xl tracking-wide">TIVITI CONTROL ROOM</h1>
        </div>
        <Link
          to="/opportunities/new"
          className="bg-brand-gradient text-white font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
        >
          + Broadcast Opportunity
        </Link>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 font-mono text-sm text-center">
          {[
            ["Creatives", stats.creatives],
            ["Clients", stats.clients],
            ["Opportunities", stats.opportunities],
            ["Applications", stats.applications],
            ["Commission Earned", `₦${stats.totalCommissionEarned.toLocaleString()}`],
          ].map(([label, val]) => (
            <div key={label} className="border border-line rounded-lg py-4">
              <p className="text-tangerine text-lg">{val}</p>
              <p className="text-mute text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="border border-line rounded-xl p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl tracking-wide">CONNECT HIRES</h2>
          <span className="font-mono text-xs text-mute">
            {applications.length} awaiting introduction
          </span>
        </div>
        <p className="text-mute text-xs font-mono mb-4">
          These applicants have been Hired — reach out to both sides (email/phone) and
          introduce them so the job can proceed.
        </p>
        {applications.length === 0 ? (
          <p className="text-mute text-sm font-mono">No hires waiting to be connected.</p>
        ) : (
          <div className="space-y-4">
            {applications.map((a) => (
              <div key={a._id} className="border-b border-line pb-4">
                <p className="text-paper text-sm font-medium mb-2">
                  {a.opportunity?.title}{" "}
                  <span className="text-mute font-mono text-xs">
                    · ₦{a.agreedAmount?.toLocaleString() || a.opportunity?.budget?.toLocaleString()}
                  </span>
                </p>
                <div className="grid md:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="bg-inkdeep border border-line rounded-lg p-3">
                    <p className="text-sky uppercase tracking-wider mb-1">Creative</p>
                    <p className="text-paper">{a.creative?.professionalName}</p>
                    <p className="text-mute">{a.creative?.user?.email}</p>
                    <p className="text-mute">{a.creative?.user?.phone || "No phone on file"}</p>
                  </div>
                  <div className="bg-inkdeep border border-line rounded-lg p-3">
                    <p className="text-leaf uppercase tracking-wider mb-1">Client</p>
                    <p className="text-paper">{a.opportunity?.postedBy?.fullName}</p>
                    <p className="text-mute">{a.opportunity?.postedBy?.email}</p>
                    <p className="text-mute">{a.opportunity?.postedBy?.phone || "No phone on file"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border border-line rounded-xl p-6 mb-8">
        <h2 className="font-display text-xl tracking-wide mb-4">ALL OPPORTUNITIES</h2>
        {opportunities.length === 0 ? (
          <p className="text-mute text-sm font-mono">No opportunities posted yet.</p>
        ) : (
          <div className="space-y-3">
            {opportunities.map((o) => (
              <div key={o._id} className="flex items-center justify-between border-b border-line pb-3">
                <div>
                  <p className="text-paper text-sm font-medium">{o.title}</p>
                  <p className="text-mute text-xs font-mono">
                    {o.category} · ₦{o.budget?.toLocaleString()} · posted by{" "}
                    {o.postedBy?.fullName} ({o.postedBy?.email})
                  </p>
                </div>
                <div className="text-right font-mono text-xs">
                  <p className="text-sky">{o.status}</p>
                  <p className="text-mute">{o.applicantCount} applicant{o.applicantCount === 1 ? "" : "s"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border border-line rounded-xl p-6">
        <h2 className="font-display text-xl tracking-wide mb-4">VERIFY CREATIVES</h2>
        <div className="space-y-3">
          {creatives.map((c) => (
            <div key={c._id} className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-paper text-sm font-medium">{c.professionalName}</p>
                <p className="text-mute text-xs font-mono">{c.category} · {c.user?.email}</p>
              </div>
              <select
                value={c.verification?.level}
                onChange={(e) => setLevel(c._id, e.target.value)}
                className="bg-inkdeep border border-line rounded-lg px-3 py-1.5 text-xs"
              >
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
