import { FaSchool, FaUserTie, FaBusAlt, FaUsers } from "react-icons/fa";

export default function WhoFor() {
  const items = [
    { icon: <FaSchool />, label: "School & School Transport Admin", color: "#3a86ff" },  // blue
    { icon: <FaUserTie />, label: "School Principals & Teachers", color: "#ff006e" },   // pink
    { icon: <FaBusAlt />, label: "School Bus Operators", color: "#ff9f1c" },            // orange
    { icon: <FaUsers />, label: "Parents & Guardians", color: "#0c8a43" },              // green
  ];

  return (
    <section className="whofor">
      <div className="container">
        <h3 className="section-title">Who it’s for?</h3>
        <div className="pill-grid">
          {items.map((it, i) => (
            <div className="pill" key={i}>
              <span style={{ fontSize: 20, color: it.color }}>{it.icon}</span>
              <span>{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
