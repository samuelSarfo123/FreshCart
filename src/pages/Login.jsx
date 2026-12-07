import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { LuStore } from "react-icons/lu";
import { supabase } from "../config/SupabaseClient";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const busy = submitting || googleLoading;

  async function handleLogin(event) {
    event.preventDefault();
    if (busy) return;

    setSubmitting(true);
    setError("");

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) throw loginError;

      const from = location.state?.from;
      const destination = from
        ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
        : "/home";

      navigate(destination, { replace: true });
    } catch (error) {
      setError(
        error.code === "invalid_credentials"
          ? "Your email or password is incorrect."
          : error.message || "Could not log in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    if (busy) return;

    setGoogleLoading(true);
    setError("");

    try {
      const { error: googleError } =
        await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/home`,
          },
        });

      if (googleError) throw googleError;
    } catch (error) {
      setError(error.message || "Could not connect to Google.");
      setGoogleLoading(false);
    }
  }

  return (
    <main className="login-page">
           <div className="landing-background" aria-hidden="true">
            <span />
            <span />
            <span />
            </div>
      <section className="login-card" aria-labelledby="login-title">
        <Link to="/" className="login-brand">
          <LuStore aria-hidden="true" />
          <span>FreshCart</span>
        </Link>

        <h1 id="login-title">Welcome back</h1>
        <p className="login-intro">
          Log in to shop your everyday essentials.
        </p>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className="login-google"
          onClick={handleGoogleLogin}
          disabled={busy}
        >
          <FcGoogle aria-hidden="true" />
          {googleLoading ? "Connecting..." : "Continue with Google"}
        </button>

        <div className="login-divider">
          <span>or log in with email</span>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="freshcart5050@hotmail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="login-submit"
            disabled={busy}
          >
            {submitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="login-signup">
          New to FreshCart? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  );
}