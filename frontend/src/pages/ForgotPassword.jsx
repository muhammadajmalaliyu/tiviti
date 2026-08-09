import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setStatus(data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl tracking-wide mb-2">FORGOT PASSWORD</h1>
      <p className="text-mute text-sm mb-8">
        Enter your email and we'll send you a link to reset your password.
      </p>

      {status ? (
        <p className="text-tangerine text-sm">{status}</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <input
            required
            type="email"
            placeholder="Email"
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && <p className="text-magenta text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-magenta text-white font-semibold py-3 rounded-lg hover:bg-tangerine transition-colors disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Reset Link"}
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
