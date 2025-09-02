export default function HowItWorks() {
  const steps = [
    { n: 1, text: "Register your school" },
    { n: 2, text: "Add buses & drivers" },
    { n: 3, text: "Start tracking" },
  ];

  return (
    <section className="how">
      <div className="container">
        <h3 className="section-title">How it works</h3>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <div className="badge">{s.n}</div>
              <div>{s.text}</div>
            </div>
          ))}
        </div>
        <p className="how-trusted">Trusted by 100+ schools in India</p>
      </div>
    </section>
  );
}





