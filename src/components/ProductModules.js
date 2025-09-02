import { 
  FaBusAlt, 
  FaRandom, 
  FaUserGraduate, 
  FaMapMarkedAlt, 
  FaChartPie, 
  FaBell, 
  FaRoute, 
  FaFileAlt, 
  FaUserShield 
} from "react-icons/fa";

const MODS = [
  { icon: <FaBusAlt />, title: "Bus Management", desc: "Add & assign buses, drivers; set capacity", color: "#e63946" },   // red
  { icon: <FaRandom />, title: "Smart Allocation", desc: "Auto-assign students to buses", color: "#ff9f1c" },              // orange
  { icon: <FaUserGraduate />, title: "Student Management", desc: "Import or manually add students", color: "#3a86ff" },    // blue
  { icon: <FaMapMarkedAlt />, title: "Live Tracking", desc: "View buses in real-time via GPS", color: "#0c8a43" },         // green
  { icon: <FaChartPie />, title: "Dashboard", desc: "Monitor transport status", color: "#8338ec" },                        // purple
  { icon: <FaBell />, title: "Parent Notification", desc: "Pickup/drop alerts sent to parents", color: "#ff006e" },        // pink
  { icon: <FaRoute />, title: "Shift & Route Scheduling", desc: "Plan morning/evening routes easily", color: "#2ec4b6" },  // teal
  { icon: <FaFileAlt />, title: "Reports", desc: "Daily logs & trip summaries", color: "#ff7b00" },                        // amber
  { icon: <FaUserShield />, title: "Role Based Access", desc: "Admin staff and limited helper logins", color: "#6a4c93" }, // indigo
];

export default function ProductModules() {
  return (
    <section className="modules">
      <div className="container">
        <div className="titlebar">
          <h3 className="section-title">Product Modules</h3>
        </div>
        <div className="modgrid">
          {MODS.map((m, i) => (
            <div className="modcard" key={i}>
              <div 
                className="icon" 
                style={{ fontSize: 26, color: m.color }}
              >
                {m.icon}
              </div>
              <div>
                <h4>{m.title}</h4>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
