import { FaEnvelope, FaPhoneAlt, FaGlobe } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="container" style={{ padding: "60px 0" }}>
      <h2
        className="section-title"
        style={{ textAlign: "center", marginBottom: "14px" }}
      >
        Contact Us
      </h2>
      <p
        style={{
          textAlign: "center",
          color: "#64748b",
          marginBottom: "40px",
          fontSize: "1rem",
        }}
      >
        Have questions or need help? Reach out to us — we’re happy to assist!
      </p>

      {/* Layout */}
      <div
        className="contact-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* Left Side: Info */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ marginBottom: "16px", color: "#1aa058" }}>Get in Touch</h3>
          <p
            style={{
              margin: "12px 0",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaEnvelope color="#1aa058" /> contact.creonox@gmail.com
          </p>
          <p
            style={{
              margin: "12px 0",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaPhoneAlt color="#1aa058" /> +91 627912903
          </p>
          <p
            style={{
              margin: "12px 0",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaGlobe color="#1aa058" /> www.creonox.in
          </p>
          <p style={{ marginTop: "20px", color: "#64748b" }}>
            Our team typically responds within 24 hours.
          </p>
        </div>

        {/* Right Side: Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ marginBottom: "16px", color: "#1aa058" }}>
            Send a Message
          </h3>
          <div style={{ display: "grid", gap: "12px" }}>
            <input
              placeholder="Your Name"
              style={{
                padding: "12px 14px",
                border: "1px solid #cbd5e1",
                borderRadius: "12px",
              }}
            />
            <input
              placeholder="Email"
              type="email"
              style={{
                padding: "12px 14px",
                border: "1px solid #cbd5e1",
                borderRadius: "12px",
              }}
            />
            <textarea
              placeholder="Message"
              rows={5}
              style={{
                padding: "12px 14px",
                border: "1px solid #cbd5e1",
                borderRadius: "12px",
                resize: "none",
              }}
            />
            <button className="btn primary" type="submit">
              Send Message
            </button>
          </div>
        </form>
      </div>

      {/* Mobile Responsive Styling */}
      <style>
        {`
          @media (max-width: 768px) {
            .contact-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}
