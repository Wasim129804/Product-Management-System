import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function ProductList({ products }) {
  if (products.length === 0) return <p>No products yet. Add your first product.</p>;
  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Category</th><th>Price (PKR)</th></tr>
      </thead>
      <tbody>
        {products.map(product => (
          <tr key={product._id}>
            <td>{product.name}</td>
            <td><span>{product.category}</span></td>
            <td>{product.price.toLocaleString("en-PK", { minimumFractionDigits: 2 })}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // GET runs when the page opens.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error();
        setProducts(await response.json());
      } catch {
        setMessage("Could not load products. Check the backend and refresh.");
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // POST sends the form data to Express.
  async function addProduct(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const product = {
      name: data.get("name").trim(),
      price: Number(data.get("price")),
      category: data.get("category").trim()
    };
    if (!product.name || !product.category) {
      setMessage("Name and category cannot be blank.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      });
      if (!response.ok) throw new Error();
      const saved = await response.json();
      setProducts(previous => [saved, ...previous]);
      form.reset();
      setMessage("Product added successfully.");
    } catch {
      setMessage("Could not save the product. Check the backend and try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <header><b>INVENTORY</b><h1>Product Management System</h1></header>
      <div className="layout">
        <section>
          <h2>Add Product</h2>
          <form onSubmit={addProduct}>
            <label>Name<input name="name" placeholder="Wireless Mouse" required /></label>
            <label>Price (PKR)<input name="price" type="number" min="0" step="0.01" placeholder="1500" required /></label>
            <label>Category<input name="category" placeholder="Electronics" required /></label>
            <button disabled={saving || loading}>{saving ? "Saving..." : "Add Product"}</button>
          </form>
          <div role="status">{message}</div>
        </section>
        <section>
          <h2>Product List <small>{products.length}</small></h2>
          {loading ? <p>Loading...</p> : <ProductList products={products} />}
        </section>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
