import Hero from "../components/Hero";
import WhoFor from "../components/WhoFor";
import About from "../components/About";
import HowItWorks from "../components/HowItWorks";
import ProductModules from "../components/ProductModules";
import { PricingPanel, ContactPanel, DemoPanel } from "../components/Panels";


export default function Home() {
  return (
    <>
      <Hero />
      <div className="container">
        <WhoFor />
        <About />
        <HowItWorks />
        <ProductModules />

        <div className="cards-2col bottom-panels">
          <PricingPanel />
          <ContactPanel />
        </div>

        <DemoPanel />
      </div>
    </>
  );
}
