import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/client.js";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords don't match");
      return;
    }
    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      setDone(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Could not reset password");
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl tracking-wide mb-2">RESET PASSWORD</h1>
      <p className="text-mute text-sm mb-8">Choose a new password for your account.</p>

      {done ? (
        <p className="text-tangerine text-sm">Password updated — redirecting you to sign in...</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <input
            required
            type="password"
            minLength={6}
            placeholder="New password (min 6 characters)"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            required
            type="password"
            minLength={6}
            placeholder="Confirm new password"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {error && <p className="text-magenta text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-magenta text-white font-semibold py-3 rounded-lg hover:bg-tangerine transition-colors"
          >
            Reset Password
          </button>
        </form>
      )}

      <p className="text-center text-sm text-mute mt-8">
        <Link to="/login" className="text-tangerine hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
