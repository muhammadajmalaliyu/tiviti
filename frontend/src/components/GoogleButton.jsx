import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";
import { useAuth } from "../api/AuthContext.jsx";

// mode="login"    -> just authenticates; backend rejects if no account exists yet
// mode="register" -> passes role/phone/category so a new account can be created
export default function GoogleButton({ mode = "login", role, phone, category, onError }) {
  const { setSession } = useAuth();
  const navigate = useNavigate();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const initialized = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!clientId) return;

    // The GIS script loads async (see index.html) — poll briefly until
    // window.google is available instead of assuming it's there on mount.
    const tryInit = () => {
      if (!window.google?.accounts?.id) return false;
      if (initialized.current) return true;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          try {
            const payload = { credential: response.credential };
            if (mode === "register") {
              payload.role = role;
              payload.phone = phone;
              payload.category = category;
            }
            const { data } = await api.post("/auth/google", payload);
            setSession(data);
            navigate(
              data.role === "creative"
                ? "/dashboard/creative"
                : data.role === "client"
                ? "/dashboard/client"
                : "/admin"
            );
          } catch (err) {
            onError?.(err.response?.data?.message || "Google sign-in failed");
          }
        },
      });
      initialized.current = true;
      setReady(true);
      return true;
    };

    if (!tryInit()) {
      const interval = setInterval(() => tryInit() && clearInterval(interval), 200);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId]);

  const handleClick = () => {
    if (!ready) {
      onError?.("Google sign-in is still loading — try again in a moment.");
      return;
    }
    window.google.accounts.id.prompt((notification) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        onError?.("Google sign-in didn't open. Check that pop-ups/third-party cookies aren't blocked, and try again.");
      }
    });
  };

  if (!clientId) return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full flex items-center justify-center gap-3 border border-line rounded-lg py-3 text-sm font-medium text-paper hover:border-tangerine transition-colors bg-ink"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.84 2.09-1.8 2.73v2.27h2.9c1.7-1.57 2.7-3.88 2.7-6.64z" />
        <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.27c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.98v2.34C2.46 16.05 5.48 18 9 18z" />
        <path fill="#FBBC05" d="M3.95 10.69A5.4 5.4 0 013.68 9c0-.59.1-1.16.27-1.69V4.97H.98A9 9 0 000 9c0 1.45.35 2.83.98 4.03l2.97-2.34z" />
        <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.46 1.95.98 4.97l2.97 2.34C4.66 5.17 6.65 3.58 9 3.58z" />
      </svg>
      Continue with Google
    </button>
  );
}
