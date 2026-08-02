import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await login(email, password);
      const dest =
        data.role === "creative"
          ? "/dashboard/creative"
          : data.role === "client"
          ? "/dashboard/client"
          : "/admin";
      navigate(dest);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl tracking-wide mb-2">SIGN IN</h1>
      <p className="text-mute text-sm mb-8">Welcome back to TIVITI.</p>

      <form onSubmit={submit} className="space-y-4">
        <input
          required
          type="email"
          placeholder="Email"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          type="password"
          placeholder="Password"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-magenta text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-magenta text-inkdeep font-semibold py-3 rounded-lg hover:bg-tangerine transition-colors"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
