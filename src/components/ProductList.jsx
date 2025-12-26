import { useProductStore } from "../context/ProductContext";

export default function ProductList() {
  const { products } = useProductStore();

  if (products.length === 0) {
    return <p style={{ textAlign: "center" }}>No hay productos creados</p>;
  }

  return (
    <div style={{ maxWidth: 600, margin: "30px auto" }}>
      <h3>Productos creados</h3>

      {products.map(p => (
        <div
          key={p.id}
          style={{
            display: "flex",
            gap: 12,
            padding: 12,
            background: "#fff",
            borderRadius: 10,
            marginBottom: 10,
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
          }}
        >
          <img
            src={p.image}
            alt={p.name}
            width={70}
            height={70}
            style={{ borderRadius: 8, objectFit: "cover" }}
          />

          <div>
            <strong>{p.name}</strong>
            <p>${p.price}</p>
            <small>{p.email}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
