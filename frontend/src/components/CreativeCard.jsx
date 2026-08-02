import { Link } from "react-router-dom";

const levelColor = {
  Registered: "text-mute border-mute",
  Verified: "text-tangerine border-tangerine",
  Pro: "text-magenta border-magenta",
  Recommended: "text-violet border-violet",
};

export default function CreativeCard({ profile }) {
  const level = profile.verification?.level || "Registered";

  return (
    <Link
      to={`/talent/${profile._id}`}
      className="group block bg-inkdeep border border-line rounded-2xl p-5 hover:border-tangerine/60 transition-colors"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-xs text-mute uppercase tracking-wider">
            {profile.category}
          </p>
          <h3 className="font-display text-xl text-paper mt-1 tracking-wide">
            {profile.professionalName || "Unnamed Creative"}
          </h3>
          <p className="text-sm text-mute mt-0.5">{profile.location || "Location not set"}</p>
        </div>
        <span
          className={`stamp font-mono text-[10px] uppercase px-2 py-1 ${levelColor[level]}`}
        >
          {level}
        </span>
      </div>

      <div className="waveform text-mute my-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-mute">
        <span>★ {profile.ratingAvg?.toFixed(1) || "New"}</span>
        <span>{profile.yearsExperience || 0}yrs exp</span>
        <span className={profile.availability ? "text-tangerine" : "text-mute"}>
          {profile.availability ? "Available" : "Booked"}
        </span>
      </div>

      {profile.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {profile.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="text-[11px] bg-ink border border-line rounded-full px-2 py-0.5 text-mute"
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
