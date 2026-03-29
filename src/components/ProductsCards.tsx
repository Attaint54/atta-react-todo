import React from "react";
import { useFetch } from "../hooks/useFetch";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

interface ProductsResponse {
  products: Product[];
}

const ProductsCards: React.FC = () => {
  const { data, loading, error } = useFetch<ProductsResponse>(
    "https://dummyjson.com/products"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={styles.grid}>
      {data?.products.map((p) => (
        <div key={p.id} style={styles.card}>
          <img src={p.thumbnail} alt={p.title} style={styles.image} />
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p style={{ fontWeight: "bold" }}>${p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductsCards;

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
    padding: "20px",
  } as React.CSSProperties,
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  } as React.CSSProperties,
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  } as React.CSSProperties,
};