import { useEffect, useState } from "react";

// Ticks every second. Returns a human label ("2d 4h", "12m 8s", "Closed")
// and an `expired` flag once the deadline has passed.
export default function useCountdown(deadline) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const target = new Date(deadline).getTime();
    if (isNaN(target) || target <= Date.now()) return; // already expired, no ticking needed

    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  const target = new Date(deadline).getTime();
  const diff = target - now;

  if (isNaN(target) || diff <= 0) {
    return { label: "Closed", expired: true };
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  let label;
  if (days > 0) label = `${days}d ${hours}h left`;
  else if (hours > 0) label = `${hours}h ${minutes}m left`;
  else if (minutes > 0) label = `${minutes}m ${seconds}s left`;
  else label = `${seconds}s left`;

  return { label, expired: false, days, hours, minutes, seconds };
}
