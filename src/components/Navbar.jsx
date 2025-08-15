import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={{fontWeight: 700, color: 'white'}}>My Sneaker Shop</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/products" style={styles.link}>Products</Link>
        <Link to="/cart" style={styles.link}>Cart</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "14px 20px",
    background: "#111827",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0
  },
  links: {
    display: "flex",
    gap: "16px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px"
  }
};