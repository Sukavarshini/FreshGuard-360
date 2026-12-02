const products = [
  {
    id: 1,
    name: "Fresh Milk",
    brand: "Amul",
    category: "Dairy",
    image: "/products/amul-milk.jpg",
    description:
      "Full cream dairy milk for everyday household consumption.",
    pack: "1 L",
    available: 24,
    unit: "units",
    customers: 9,
    demand: 9,
    expiry: "Expires today",
    risk: 92,
    action: "Discount",
    actionValue: "15 units",
  },
  {
    id: 2,
    name: "Strawberries",
    brand: "Fresho",
    category: "Fruits",
    image: "/products/strawberries.jpg",
    description:
      "Fresh strawberries selected for everyday snacking and desserts.",
    pack: "250 g",
    available: 12,
    unit: "packs",
    customers: 6,
    demand: 8,
    expiry: "Expires tomorrow",
    risk: 68,
    action: "Promote",
    actionValue: "today",
  },
  {
    id: 3,
    name: "Chicken Breast",
    brand: "Godrej",
    category: "Meat",
    image: "/products/chicken-breast.jpg",
    description:
      "Fresh boneless chicken breast suitable for everyday cooking.",
    pack: "500 g",
    available: 18,
    unit: "packs",
    customers: 14,
    demand: 14,
    expiry: "Expires today",
    risk: 86,
    action: "Priority sale",
    actionValue: "today",
  },
  {
    id: 4,
    name: "Plain Yogurt",
    brand: "Milky Mist",
    category: "Dairy",
    image: "/products/yogurt.jpg",
    description:
      "Creamy plain yogurt suitable for breakfast and everyday meals.",
    pack: "400 g",
    available: 30,
    unit: "cups",
    customers: 18,
    demand: 22,
    expiry: "Expires in 2 days",
    risk: 61,
    action: "Monitor stock",
    actionValue: "",
  },
];

function getRiskLabel(score) {
  if (score >= 80) {
    return "High";
  }

  if (score >= 60) {
    return "Medium";
  }

  return "Low";
}

function ProductRiskCard({ product }) {
  const riskLabel = getRiskLabel(product.risk);

  const potentialExcess = Math.max(
    product.available - product.demand,
    0
  );

  return (
    <article className="product-card">

      {/* Product image */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <span
          className={`risk-badge ${riskLabel.toLowerCase()}`}
        >
          {riskLabel} risk
        </span>
      </div>

      {/* Product information */}
      <div className="product-card-content">

        {/* Category + brand */}
        <div className="product-top-row">
          <span className="product-category">
            {product.category}
          </span>

          <span className="product-brand">
            {product.brand}
          </span>
        </div>

        {/* Product name */}
        <h3>{product.name}</h3>

        {/* Description */}
        <p className="product-description">
          {product.description}
        </p>

        {/* Pack size */}
        <span className="product-pack">
          {product.pack}
        </span>

        {/* Main metrics */}
        <div className="product-metrics">

          <div className="product-metric">
            <span>Available</span>

            <strong>
              {product.available}
              <small>{product.unit}</small>
            </strong>
          </div>

          <div className="product-metric">
            <span>Expected demand</span>

            <strong>
              {product.demand}
              <small>{product.unit}</small>
            </strong>
          </div>

        </div>

        {/* Secondary metrics */}
        <div className="product-secondary">

          <div>
            <span>Customers asked</span>
            <strong>{product.customers}</strong>
          </div>

          <div>
            <span>Potential excess</span>

            <strong>
              {potentialExcess} {product.unit}
            </strong>
          </div>

        </div>

        {/* Risk score */}
        <div className="product-risk-row">

          <div>
            <span>Risk score</span>
            <strong>{product.risk}/100</strong>
          </div>

          <div className="risk-progress">
            <div
              className={`risk-progress-fill ${riskLabel.toLowerCase()}`}
              style={{
                width: `${product.risk}%`,
              }}
            ></div>
          </div>

        </div>

        {/* Expiry */}
        <div className="product-expiry">
          <span>◷</span>
          {product.expiry}
        </div>

        {/* Recommended action */}
        <button className="product-action">
          <span>{product.action}</span>

          {product.actionValue && (
            <span>{product.actionValue}</span>
          )}

          <span>→</span>
        </button>

      </div>
    </article>
  );
}

export { products };

export default ProductRiskCard;