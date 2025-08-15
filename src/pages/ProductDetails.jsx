import { useParams, Link } from "react-router-dom";
import products from "../data/products.js";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <h2 style={{padding: 20}}>Product not found</h2>;

  return (
    <div style={styles.wrapper}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <div style={styles.info}>
        <h2>{product.name}</h2>
        <p style={{fontWeight: 700, fontSize: 18}}>${product.price}</p>
        <p>{product.description}</p>
        <Link to="/cart" style={styles.btn}>Add to Cart</Link>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    padding: "20px",
    alignItems: "center"
  },
  image: {
    width: "100%",
    borderRadius: "12px",
    maxHeight: "420px",
    objectFit: "cover"
  },
  info: {},
  btn: {
    display: "inline-block",
    marginTop: "10px",
    background: "#2563eb",
    color: "white",
    padding: "10px 14px",
    textDecoration: "none",
    borderRadius: "8px"
  }
};