import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../config/SupabaseClient";


export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  async function handleSignUp(event) {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/home`,
        },
      });

      if (signUpError) throw signUpError;

      if (data.session) {
        navigate("/home", { replace: true });
      } else {
        setMessage(
          "Check your inbox for a confirmation link if your address is eligible for signup. If you already have an account, log in."
        );
        setPassword("");
        setConfirmPassword("");
      }
    } catch (error) {
      setError(error.message || "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="login-page signup-page">
      <div className="landing-background" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <section className="login-card" aria-labelledby="signup-title">
        <Link to="/" className="login-brand">
          FreshCart
        </Link>

        <h1 id="signup-title">Create your account</h1>

        <p className="login-intro">
          Your everyday essentials are a few clicks away.
        </p>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="signup-message" role="status">
            {message}
          </p>
        )}

        <form className="login-form" onSubmit={handleSignUp}>
          <div className="login-field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              disabled={submitting}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              disabled={submitting}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              autoComplete="new-password"
              disabled={submitting}
              required
            />
          </div>

          <button
            type="submit"
            className="login-submit"
            disabled={submitting}
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="login-signup">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}