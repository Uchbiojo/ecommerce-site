import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.img} />
      <div style={{padding: "10px"}}>
        <h3 style={{margin: "6px 0"}}>{product.name}</h3>
        <p style={{margin: "6px 0", fontWeight: 700}}>${product.price}</p>
        <Link to={`/products/${product.id}`} style={styles.btn}>View Details</Link>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    overflow: "hidden",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
  },
  img: {
    width: "100%",
    height: "220px",
    objectFit: "cover"
  },
  btn: {
    display: "inline-block",
    background: "#2563eb",
    color: "white",
    padding: "8px 12px",
    textDecoration: "none",
    borderRadius: "8px",
    marginTop: "8px"
  }
};