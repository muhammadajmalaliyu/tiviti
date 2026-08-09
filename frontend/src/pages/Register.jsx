import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../api/AuthContext.jsx";
import GoogleButton from "../components/GoogleButton.jsx";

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

export default function Register() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get("role") === "client" ? "client" : "creative");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    category: "Voice-over",
  });
  const [error, setError] = useState("");
  const [googleError, setGoogleError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register({ ...form, role });
      navigate(role === "creative" ? "/dashboard/creative" : "/dashboard/client");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl tracking-wide mb-2">JOIN TIVITI</h1>
      <p className="text-mute text-sm mb-8">Create your account to get started.</p>

      <div className="flex bg-inkdeep border border-line rounded-full p-1 mb-8">
        {["creative", "client"].map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
              role === r ? "bg-magenta text-white" : "text-mute"
            }`}
          >
            {r === "creative" ? "I'm a Creative" : "I'm Hiring"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-4">
        <input
          required
          placeholder="Full name"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          required
          type="email"
          placeholder="Email"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          type="password"
          minLength={6}
          placeholder="Password (min 6 characters)"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <input
          required
          placeholder="Phone number"
          className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        {role === "creative" && (
          <select
            className="w-full bg-inkdeep border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-tangerine"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        )}

        {error && <p className="text-magenta text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-magenta text-white font-semibold py-3 rounded-lg hover:bg-tangerine transition-colors"
        >
          Create Account
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-line" />
        <span className="text-xs text-mute font-mono uppercase">or</span>
        <div className="h-px flex-1 bg-line" />
      </div>

      {form.phone ? (
        <div className="flex justify-center">
          <GoogleButton mode="register" role={role} phone={form.phone} category={form.category} onError={setGoogleError} />
        </div>
      ) : (
        <p className="text-mute text-xs text-center font-mono">
          Fill in your phone number above to sign up with Google instead.
        </p>
      )}
      {googleError && <p className="text-magenta text-sm text-center mt-2">{googleError}</p>}

      <p className="text-center text-sm text-mute mt-8">
        Already have an account?{" "}
        <Link to="/login" className="text-tangerine hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
