export default function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap container">
        {/* Left Side - Text Content */}
        <div className="hero-text">
          <div className="kicker">
            ✨ 14-day free trial — No credit card
          </div>
          <h1>
            Manage Your <br />
            <span className="accent">School Transport</span> — Smarter, Safer, Simpler
          </h1>
          <p>
            Real-time tracking • Smart bus allocation • Instant parent alerts
          </p>
          <div className="cta">
            
            <button className="btn primary">Start Free Trial</button>

            {/* 🔽 Smooth scroll to Demo section */}
            <button
              className="btn secondary"
              onClick={() =>
                document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Request Demo
            </button>
          </div>
        </div>

        {/* Right Side - Circle Illustration */}
        <div className="illustration">
          {/* keep your SVG here */}
        </div>
      </div>
    </section>
  );
}
