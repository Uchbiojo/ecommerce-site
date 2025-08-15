import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.hero}>
      <h1 style={{marginBottom: 8}}>Welcome to My Ecommerce Store</h1>
      <p style={{maxWidth: 600, margin: "0 auto 16px"}}>
        Shop your favorite sneakers at great prices. Responsive on any device.
      </p>
      <Link to="/products" style={styles.cta}>Browse Products</Link>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "48px 20px"
  },
  cta: {
    display: "inline-block",
    padding: "10px 16px",
    background: "#16a34a",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px"
  }
};