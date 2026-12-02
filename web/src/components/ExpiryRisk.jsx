const products = [
  {
    name: "Fresh Milk",
    quantity: 24,
    unit: "units",
    risk: "High Risk",
    riskLevel: "high",
    expiry: "Today",
  },
  {
    name: "Strawberries",
    quantity: 12,
    unit: "packs",
    risk: "Medium Risk",
    riskLevel: "medium",
    expiry: "Tomorrow",
  },
  {
    name: "Chicken Breast",
    quantity: 18,
    unit: "packs",
    risk: "High Risk",
    riskLevel: "high",
    expiry: "Today",
  },
  {
  name: "Yogurt",
  quantity: 30,
  unit: "cups",
  risk: "Medium Risk",
  riskLevel: "medium",
  expiry: "In 2 days",
  },
];

function ExpiryRisk() {
  return (
    <section className="content-card">
      <div className="section-header">
        <div>
          <h2>Expiry Risk</h2>
          <p>Products requiring attention</p>
        </div>

        <button>View All</button>
      </div>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-row" key={product.name}>
            <div>
              <strong>{product.name}</strong>

              <span>
                {product.quantity} {product.unit} remaining
              </span>
            </div>

            <span className={`risk ${product.riskLevel}`}>
              {product.risk}
            </span>

            <strong>{product.expiry}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExpiryRisk;