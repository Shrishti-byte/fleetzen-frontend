import ProductModules from "../components/ProductModules";

export default function Products() {
  return (
    <div className="container" style={{padding:"24px 0"}}>
      <h2 className="section-title">All Modules</h2>
      <p style={{color:"#64748b",marginBottom:14}}>Explore FleetZen’s smart school bus management suite.</p>
      <ProductModules />
    </div>
  );
}
