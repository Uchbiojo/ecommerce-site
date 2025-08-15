import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Products() {
  return (
    <div style={styles.wrapper}>
      <h2 style={{margin: "16px 0"}}>All Products</h2>
      <div style={styles.grid}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "20px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  }
};