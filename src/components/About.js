export default function About() {
  return (
    <section className="about">
      <div className="container cards-2col">
        {/* LEFT: Text */}
        <div className="card">
          <h3 className="section-title">About FleetZen</h3>
          <p>
            FleetZen is an intelligent platform built to automate and simplify
            school transport. From assigning students to the right buses, to live
            GPS tracking and sending pickup/drop alerts to parents — FleetZen
            handles it all from one powerful dashboard.
          </p>
        </div>

        {/* RIGHT: Road Map Illustration */}
        <div className="card illobox">
          <svg
            className="about-illustration"
            viewBox="0 0 400 200"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
          >
            {/* Background */}
            <rect width="400" height="200" rx="20" fill="url(#grad)" />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a8f0c6" />
                <stop offset="100%" stopColor="#d2ffd9" />
              </linearGradient>
            </defs>

            {/* Road */}
            <path
              d="M20 180 Q 150 20, 380 120"
              fill="none"
              stroke="#444"
              strokeWidth="40"
              strokeLinecap="round"
            />
            <path
              d="M20 180 Q 150 20, 380 120"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeDasharray="12 8"
            />

            {/* Location Pin */}
            <circle cx="370" cy="120" r="16" fill="#ff5a54" />
            <circle cx="370" cy="120" r="6" fill="#fff" />

            {/* Bus */}
            <rect
              x="200"
              y="100"
              width="40"
              height="25"
              rx="4"
              fill="#ffd166"
              stroke="#d6a23a"
            />
            <circle cx="210" cy="125" r="6" fill="#222" />
            <circle cx="230" cy="125" r="6" fill="#222" />
          </svg>
        </div>
      </div>


      <div className="container">
        <div className="card">
          <h3 className="section-title">Try for free</h3>
          <p>
            Try FleetZen free for 14 days. No credit card, no setup fees. All
            feature access: experience smarter, safer school transport.
          </p>
        </div>
      </div>
    </section>
  );
}
