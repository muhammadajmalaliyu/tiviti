import { Link } from "react-router-dom";

export default function OpportunityCard({ opp }) {
  const daysLeft = Math.ceil((new Date(opp.deadline) - new Date()) / 86400000);

  return (
    <Link
      to={`/opportunities/${opp._id}`}
      className="group block bg-inkdeep border border-line rounded-2xl p-5 hover:border-magenta/60 transition-colors"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-magenta">
          {opp.category}
        </span>
        {opp.featured && (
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
        <span className="text-tangerine">₦{opp.budget?.toLocaleString()}</span>
        <span className={daysLeft <= 3 ? "text-magenta" : "text-mute"}>
          {daysLeft > 0 ? `${daysLeft}d left` : "Closing"}
        </span>
      </div>
    </Link>
  );
}
