import { useEffect, useState } from "react";

function Inventory() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => response.json())
      .then((data) => {
        setInventory(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load inventory:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading inventory...</h2>;
  }

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="welcome">Store Operations</p>
          <h1>Inventory</h1>
          <p className="page-description">
            Monitor fresh food stock and expiry risk.
          </p>
        </div>

        <button className="primary-button">
          + Add Product
        </button>
      </header>

      <section className="inventory-card">
        <div className="inventory-toolbar">
          <div>
            <h2>Fresh Food Inventory</h2>
            <p>
              {inventory.length} products currently monitored
            </p>
          </div>

          <input
            type="text"
            placeholder="Search products..."
          />
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Expiry</th>
                <th>Risk</th>
                <th>Recommended Action</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((product) => (
                <tr key={product.id}>
                  <td>
                    <strong>{product.name}</strong>
                  </td>

                  <td>{product.category}</td>

                  <td>{product.stock}</td>

                  <td>₹{product.price}</td>

                  <td>{product.expiry}</td>

                  <td>
                    <span
                      className={`inventory-risk ${product.risk.toLowerCase()}`}
                    >
                      {product.risk}
                    </span>
                  </td>

                  <td>{product.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Inventory;