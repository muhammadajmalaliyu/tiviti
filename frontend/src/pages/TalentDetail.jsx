import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client.js";

export default function TalentDetail() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/creatives/${id}`).then((res) => setProfile(res.data));
  }, [id]);

  if (!profile)
    return <p className="max-w-3xl mx-auto px-6 py-16 text-mute font-mono text-sm">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="flex items-start justify-between mb-2">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-tangerine">
            {profile.category}
          </span>
          <h1 className="font-display text-4xl tracking-wide mt-1">{profile.professionalName}</h1>
          <p className="text-mute mt-1">{profile.location}</p>
          {(profile.user?.email || profile.user?.phone) && (
            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-sky mt-2">
              {profile.user?.phone && <span>{profile.user.phone}</span>}
              {profile.user?.email && <span>{profile.user.email}</span>}
            </div>
          )}
        </div>
        <span className="stamp font-mono text-xs uppercase px-3 py-1.5 text-tangerine border-tangerine">
          {profile.verification?.level}
        </span>
      </div>

      <div className="waveform text-tangerine my-6">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 font-mono text-sm text-center mb-8">
        <div className="border border-line rounded-lg py-3">
          <p className="text-tangerine text-lg">{profile.ratingAvg?.toFixed(1) || "—"}</p>
          <p className="text-mute text-xs mt-1">Rating</p>
        </div>
        <div className="border border-line rounded-lg py-3">
          <p className="text-paper text-lg">{profile.yearsExperience}</p>
          <p className="text-mute text-xs mt-1">Years Exp.</p>
        </div>
        <div className="border border-line rounded-lg py-3">
          <p className={profile.availability ? "text-tangerine text-lg" : "text-mute text-lg"}>
            {profile.availability ? "Yes" : "No"}
          </p>
          <p className="text-mute text-xs mt-1">Available</p>
        </div>
      </div>

      {profile.bio && (
        <p className="text-paper leading-relaxed mb-8 whitespace-pre-wrap">{profile.bio}</p>
      )}

      {profile.skills?.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-lg tracking-wide mb-3">SKILLS</h3>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span
                key={s}
                className="text-xs bg-inkdeep border border-line rounded-full px-3 py-1 text-mute"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {profile.languages?.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-lg tracking-wide mb-3">LANGUAGES</h3>
          <p className="text-mute text-sm">{profile.languages.join(", ")}</p>
        </div>
      )}

      {profile.portfolio?.voiceSamples?.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-lg tracking-wide mb-3">VOICE SAMPLES</h3>
          <div className="space-y-3">
            {profile.portfolio.voiceSamples.map((v, i) => (
              <audio key={i} controls src={v.url} className="w-full" />
            ))}
          </div>
        </div>
      )}

      {profile.portfolio?.images?.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display text-lg tracking-wide mb-3">PORTFOLIO</h3>
          <div className="grid grid-cols-3 gap-3">
            {profile.portfolio.images.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt={img.caption || ""}
                className="rounded-lg border border-line aspect-square object-cover"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
