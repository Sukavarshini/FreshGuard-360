const riskProducts = [
  {
    name: "Fresh Milk",
    stock: 24,
    expiry: "Today",
    risk: "High",
    action: "Discount immediately",
  },
  {
    name: "Chicken Breast",
    stock: 18,
    expiry: "Today",
    risk: "High",
    action: "Move to priority sale",
  },
  {
    name: "Strawberries",
    stock: 12,
    expiry: "Tomorrow",
    risk: "Medium",
    action: "Promote today",
  },
  {
    name: "Yogurt",
    stock: 30,
    expiry: "In 2 days",
    risk: "Medium",
    action: "Monitor stock",
  },
];

function ExpiryRisk() {
  return (
    <div>
      <header className="page-header">
        <div>
          <p className="welcome">Store Operations</p>
          <h1>Expiry Risk</h1>
          <p className="page-description">
            Identify products that may become waste soon.
          </p>
        </div>
      </header>

      <section className="inventory-card">
        <div className="inventory-toolbar">
          <div>
            <h2>Products Requiring Attention</h2>
            <p>
              {riskProducts.length} products currently at risk
            </p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Stock</th>
                <th>Expiry</th>
                <th>Risk Level</th>
                <th>Recommended Action</th>
              </tr>
            </thead>

            <tbody>
              {riskProducts.map((product) => (
                <tr key={product.name}>
                  <td>
                    <strong>{product.name}</strong>
                  </td>

                  <td>{product.stock}</td>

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

export default ExpiryRisk;