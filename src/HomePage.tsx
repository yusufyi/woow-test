import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { me } from "./api";
import { auth } from "./auth";

/* ---------- TYPES ---------- */
type User = {
  username: string;
  email: string;
};

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

/* ---------- COMPONENT ---------- */
export default function HomePage() {
  const nav = useNavigate();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [cart, setCart] = useState<CartItem[]>([]);

  /* ---------- AUTH CHECK ---------- */
  if (!auth.isAuthed()) return <Navigate to="/login" replace />;

  useEffect(() => {
    const token = auth.get();

    me(token)
      .then((u) => setUser({ username: u.username, email: u.email }))
      .catch(() => {
        auth.clear();
        nav("/login", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [nav]);

  /* ---------- PRODUCTS FETCH ---------- */
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error("Products load failed");
        return body.products as Product[];
      })
      .then(setProducts)
      .catch((e) => setProductsError(e.message))
      .finally(() => setProductsLoading(false));
  }, []);

  /* ---------- CART LOGIC (NO QTY) ---------- */
  function addToCart(p: Product) {
    setCart((prev) => {
      if (prev.find((x) => x.id === p.id)) return prev;
      return [...prev, p];
    });
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }

  const cartTotal = cart.reduce((sum, i) => sum + i.price, 0);

  if (loading) return <div data-testid="home-loading">Checking session...</div>;

  /* ---------- UI ---------- */
  return (
    <div style={{ padding: 24 }}>
      <h1 data-testid="home-title">Home</h1>

      {user && (
        <div data-testid="home-user">
          Logged in as <b>{user.username}</b> ({user.email})
        </div>
      )}

      <button
        data-testid="logout"
        style={{ marginTop: 12 }}
        onClick={() => {
          auth.clear();
          nav("/login");
        }}
      >
        Logout
      </button>

      <div data-testid="cart-count" style={{ marginTop: 12 }}>
        Cart items: <b>{cart.length}</b>
      </div>

      {/* ---------- PRODUCTS ---------- */}
      <hr style={{ margin: "24px 0" }} />
      <h2 data-testid="products-title">Products</h2>

      {productsLoading && <div data-testid="products-loading">Loading products...</div>}
      {productsError && <div data-testid="products-error">{productsError}</div>}

      {!productsLoading && !productsError && (
        <ul data-testid="products-list" style={{ padding: 0 }}>
          {products.map((p) => (
            <li
              key={p.id}
              data-testid={`product-${p.id}`}
              style={{
                listStyle: "none",
                display: "flex",
                gap: 16,
                padding: 12,
                borderBottom: "1px solid #eee",
              }}
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                width={80}
                height={60}
                style={{ objectFit: "cover", borderRadius: 6 }}
              />

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{p.title}</div>
                <div>£{p.price}</div>

                <button
                  data-testid={`add-to-cart-${p.id}`}
                  style={{ marginTop: 8 }}
                  onClick={() => addToCart(p)}
                  disabled={cart.some((c) => c.id === p.id)}
                >
                  {cart.some((c) => c.id === p.id) ? "Added" : "Add to cart"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* ---------- CART ---------- */}
      <hr style={{ margin: "24px 0" }} />
      <h2 data-testid="cart-title">Cart</h2>

      {cart.length === 0 ? (
        <div data-testid="cart-empty">Cart is empty</div>
      ) : (
        <>
          <ul data-testid="cart-list" style={{ padding: 0 }}>
            {cart.map((i) => (
              <li
                key={i.id}
                data-testid={`cart-item-${i.id}`}
                style={{
                  listStyle: "none",
                  display: "flex",
                  gap: 16,
                  padding: 12,
                  borderBottom: "1px solid #eee",
                }}
              >
                <img
                  src={i.thumbnail}
                  alt={i.title}
                  width={60}
                  height={45}
                  style={{ objectFit: "cover", borderRadius: 6 }}
                />

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{i.title}</div>
                  <div>£{i.price}</div>
                </div>

                <button
                  data-testid={`remove-from-cart-${i.id}`}
                  onClick={() => removeFromCart(i.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div data-testid="cart-total" style={{ marginTop: 12 }}>
            Total: <b>£{cartTotal.toFixed(2)}</b>
          </div>
        </>
      )}
    </div>
  );
}