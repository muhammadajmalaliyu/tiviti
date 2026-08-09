import { Link } from "react-router-dom";
import useCountdown from "../hooks/useCountdown.js";

export default function OpportunityCard({ opp }) {
  const { label, expired, hours, days } = useCountdown(opp.deadline);
  const urgent = !expired && !days && hours < 3;

  return (
    <Link
      to={`/opportunities/${opp._id}`}
      className={`group block border rounded-2xl p-5 transition-colors ${
        expired
          ? "bg-inkdeep border-line opacity-60"
          : "bg-inkdeep border-line hover:border-magenta/60"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-magenta">
          {opp.category}
        </span>
        {opp.featured && !expired && (
          <span className="font-mono text-[10px] uppercase text-tangerine border border-tangerine rounded-full px-2 py-0.5">
            Featured
          </span>
        )}
      </div>

      <h3 className="font-display text-lg text-paper mt-2 tracking-wide leading-snug">
        {opp.title}
      </h3>

      <p className="text-sm text-mute mt-1">
        {opp.remote ? "Remote" : opp.location} · {opp.duration || "Duration TBD"}
      </p>

      <div className="flex items-center justify-between mt-4 font-mono text-sm">
        <span className={expired ? "text-mute line-through" : "text-tangerine"}>
          ₦{opp.budget?.toLocaleString()}
        </span>
        <span className={expired ? "text-mute font-semibold" : urgent ? "text-magenta" : "text-mute"}>
          {label}
        </span>
      </div>
    </Link>
  );
}
