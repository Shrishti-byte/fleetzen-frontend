import { FaRupeeSign, FaEnvelope, FaPhoneAlt, FaGlobe } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function PricingPanel() {
  return (
    <div className="card pricecard">
      <h3 className="section-title">Pricing :</h3>
      <div className="money">
        <FaRupeeSign style={{ verticalAlign: "-3px" }} /> 999 / month
      </div>
      <p className="muted">Multi-School Plan — Custom Pricing</p>
    </div>
  );
}

export function ContactPanel() {
  return (
    <div className="card">
      <h3 className="section-title">Contact & Support</h3>
      <div className="contact-list">
        <div>
          <FaEnvelope /> &nbsp; contact.Creonox@gmail.com
        </div>
        <div>
          <FaPhoneAlt /> &nbsp; +91 627912903
        </div>
        <div>
          <FaGlobe /> &nbsp; www.creonox.in
        </div>
      </div>
    </div>
  );
}

export function DemoPanel() {
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  return (
    <div id="demo" className="demo">
      <div className="kicker-green">Want A Live DEMO ?</div>
      <p>
        Enter your email and we’ll schedule a personalized walk-through of
        FleetZen for your school
      </p>
      <div className="inputrow">
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn primary" onClick={() => nav("/contact")}>
          Request Demo
        </button>
      </div>
    </div>
  );
}
