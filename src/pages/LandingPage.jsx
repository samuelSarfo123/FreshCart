

import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main className="landing-page">
        <div className="landing-background" aria-hidden="true">
            <span />
            <span />
            <span />
        </div>
      <section className="landing-content">
        <p className="landing-brand">FreshCart</p>

        <h1>Fresh essentials, delivered to your door.</h1>

        <p>
          Shop groceries, discover everyday favorites,
          and make your next shopping trip effortless.
        </p>

        <Link to="/signup" className="landing-start">
          Get Started
        </Link>

        <p className="landing-login">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}