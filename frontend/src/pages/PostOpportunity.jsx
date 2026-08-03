import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";
import { useAuth } from "../api/AuthContext.jsx";

const CATEGORIES = [
  "Voice-over",
  "Modelling",
  "Acting",
  "Presenting",
  "Photography",
  "Videography",
  "Content Creation",
  "Other",
];

export default function PostOpportunity() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: "",
    category: "Voice-over",
    description: "",
    location: "",
    remote: false,
    budget: "",
    deadline: "",
    duration: "",
    gender: "Any",
    ageRange: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        title: form.title,
        category: form.category,
        description: form.description,
        location: form.location,
        remote: form.remote,
        budget: Number(form.budget),
        deadline: form.deadline,
        duration: form.duration,
        requirements: { gender: form.gender, ageRange: form.ageRange },
      };
      await api.post("/opportunities", payload);
      navigate(user?.role === "admin" ? "/admin" : "/dashboard/client");
    } catch (err) {
      setError(err.response?.data?.message || "Could not post opportunity");
    }
  };

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl tracking-wide mb-2">POST AN OPPORTUNITY</h1>
      {user?.role === "admin" && (
        <p className="text-mute text-sm mb-6">
          Broadcasting a job on behalf of a client (e.g. one that came in via
          WhatsApp) — this goes straight onto the Opportunity Board for every
          registered creative to see and apply to.
        </p>
      )}
      <form onSubmit={submit} className="space-y-4">
        <input
          required
          placeholder="Title (e.g. Radio Commercial Voice-over)"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.title}
          onChange={set("title")}
        />
        <select
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.category}
          onChange={set("category")}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <textarea
          required
          placeholder="Describe the job, deliverables and expectations"
          rows={5}
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.description}
          onChange={set("description")}
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Location"
            className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.location}
            onChange={set("location")}
          />
          <label className="flex items-center gap-2 text-sm text-mute">
            <input type="checkbox" checked={form.remote} onChange={set("remote")} />
            Remote
          </label>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input
            required
            type="number"
            placeholder="Budget (₦)"
            className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.budget}
            onChange={set("budget")}
          />
          <input
            required
            type="date"
            className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.deadline}
            onChange={set("deadline")}
          />
        </div>
        <input
          placeholder="Duration (e.g. 1 day, 60 seconds)"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.duration}
          onChange={set("duration")}
        />
        <div className="grid grid-cols-2 gap-4">
          <select
            className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.gender}
            onChange={set("gender")}
          >
            <option>Any</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input
            placeholder="Age range (e.g. 25-35)"
            className="bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.ageRange}
            onChange={set("ageRange")}
          />
        </div>

        {error && <p className="text-magenta text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-magenta text-white font-semibold py-3 rounded-lg hover:bg-tangerine transition-colors"
        >
          Post Opportunity
        </button>
      </form>
    </div>
  );
}
