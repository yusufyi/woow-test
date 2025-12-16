import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
};

export default function ProductsPage() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error(body?.message || "Failed to load products");
        return body;
      })
      .then((data) => setProducts(data.products))
      .catch((e: any) => setError(e?.message ?? "Error"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1 data-testid="products-title">Products</h1>

      {loading && <div data-testid="products-loading">Loading...</div>}
      {error && <div data-testid="products-error">{error}</div>}

      {!loading && !error && (
        <ul data-testid="products-list">
          {products.map((p) => (
            <li key={p.id} data-testid={`product-${p.id}`}>
              {p.title} - £{p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}