import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Fresh Milk",
    brand: "Amul",
    category: "Dairy",
    image: "/products/amul-milk.jpg",
    stock: 24,
    unit: "units",
    demand: 9,
    customers: 9,
    expiry: "Today",
    risk: 92,
    riskLevel: "High",
    action: "Discount",
    actionDetail: "15 units",
  },
  {
    id: 2,
    name: "Strawberries",
    brand: "Fresho",
    category: "Fruits",
    image: "/products/strawberries.jpg",
    stock: 12,
    unit: "packs",
    demand: 8,
    customers: 6,
    expiry: "Tomorrow",
    risk: 68,
    riskLevel: "Medium",
    action: "Promote",
    actionDetail: "Today",
  },
  {
    id: 3,
    name: "Chicken Breast",
    brand: "Godrej",
    category: "Meat",
    image: "/products/chicken-breast.jpg",
    stock: 18,
    unit: "packs",
    demand: 14,
    customers: 14,
    expiry: "Today",
    risk: 86,
    riskLevel: "High",
    action: "Priority sale",
    actionDetail: "Today",
  },
  {
    id: 4,
    name: "Plain Yogurt",
    brand: "Milky Mist",
    category: "Dairy",
    image: "/products/yogurt.jpg",
    stock: 30,
    unit: "cups",
    demand: 22,
    customers: 18,
    expiry: "In 2 days",
    risk: 61,
    riskLevel: "Medium",
    action: "Monitor stock",
    actionDetail: "Today",
  },
];

const wasteRecords = [
  {
    product: "Fresh Milk",
    quantity: 6,
    reason: "Expired",
    value: "₹348",
    date: "Today",
  },
  {
    product: "Bananas",
    quantity: 8,
    reason: "Damaged",
    value: "₹240",
    date: "Yesterday",
  },
  {
    product: "Chicken Breast",
    quantity: 3,
    reason: "Expired",
    value: "₹960",
    date: "Yesterday",
  },
  {
    product: "Strawberries",
    quantity: 4,
    reason: "Quality issue",
    value: "₹720",
    date: "2 days ago",
  },
];

const transfers = [
  {
    product: "Fresh Milk",
    from: "Store 014",
    to: "Store 021",
    quantity: 15,
    value: "₹870",
    status: "Recommended",
  },
  {
    product: "Strawberries",
    from: "Store 014",
    to: "Store 008",
    quantity: 6,
    value: "₹1,080",
    status: "Review",
  },
  {
    product: "Plain Yogurt",
    from: "Store 014",
    to: "Store 019",
    quantity: 10,
    value: "₹450",
    status: "Recommended",
  },
];

function Icon({ name, size = 18 }) {
  const icons = {
    grid: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </svg>
    ),
    box: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
        <path d="M4 7.5 12 12l8-4.5M12 12v9" />
      </svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    waste: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" />
      </svg>
    ),
    transfer: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
      </svg>
    ),
    chart: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M4 19V5M4 19h16" />
        <path d="m7 15 3-4 3 2 5-7" />
      </svg>
    ),
    report: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 13h6M9 17h6M9 9h2" />
      </svg>
    ),
    settings: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19 12a7 7 0 0 0-.2-1.7l2-1.5-2-3.4-2.3.9a8 8 0 0 0-2.9-1.7L13.3 3H9.4l-.4 2.6a8 8 0 0 0-2.9 1.7l-2.3-.9-2 3.4 2 1.5A7 7 0 0 0 3.6 12c0 .6.1 1.2.2 1.7l-2 1.5 2 3.4 2.3-.9a8 8 0 0 0 2.9 1.7l.4 2.6h3.9l.4-2.6a8 8 0 0 0 2.9-1.7l2.3.9 2-3.4-2-1.5c.1-.5.2-1.1.2-1.7Z" />
      </svg>
    ),
    bell: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </svg>
    ),
    search: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 5 5" />
      </svg>
    ),
    arrow: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M5 12h13M13 6l6 6-6 6" />
      </svg>
    ),
    leaf: (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M20 4C10 4 5 8 5 14c0 3 2 5 5 5 6 0 10-5 10-15Z" />
        <path d="M4 20c4-5 7-7 12-9" />
      </svg>
    ),
  };

  return <span className="icon">{icons[name]}</span>;
}

function RiskBadge({ level }) {
  return (
    <span className={`risk-badge ${level.toLowerCase()}`}>
      <span className="risk-dot"></span>
      {level} risk
    </span>
  );
}

function MetricCard({ label, value, change, positive, icon }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span className="metric-label">{label}</span>
        <div className="metric-icon">
          <Icon name={icon} size={17} />
        </div>
      </div>

      <div className="metric-value">{value}</div>

      <div className={`metric-change ${positive ? "positive" : ""}`}>
        {positive ? "↑" : "•"} {change}
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-area">
        <img src={product.image} alt={product.name} />
        <RiskBadge level={product.riskLevel} />
      </div>

      <div className="product-body">
        <div className="product-category">
          {product.category}
          <span>{product.brand}</span>
        </div>

        <h3>{product.name}</h3>

        <p className="product-description">
          Fresh {product.name.toLowerCase()} suitable for everyday
          store operations and customer demand.
        </p>

        <div className="product-stats">
          <div>
            <span>Available</span>
            <strong>
              {product.stock} {product.unit}
            </strong>
          </div>

          <div>
            <span>Expected demand</span>
            <strong>
              {product.demand} {product.unit}
            </strong>
          </div>
        </div>

        <div className="product-secondary">
          <div>
            <span>Customers asked</span>
            <strong>{product.customers}</strong>
          </div>

          <div>
            <span>Potential excess</span>
            <strong>
              {product.stock - product.demand} {product.unit}
            </strong>
          </div>
        </div>

        <div className="risk-score">
          <div className="risk-score-header">
            <span>Risk score</span>
            <strong>{product.risk}/100</strong>
          </div>

          <div className="risk-progress">
            <div
              className={`risk-progress-fill ${product.riskLevel.toLowerCase()}`}
              style={{ width: `${product.risk}%` }}
            ></div>
          </div>
        </div>

        <div className="expiry-row">
          <span className="expiry-icon">◷</span>
          Expires {product.expiry}
        </div>

        <button className="recommendation-button">
          <span>{product.action}</span>
          <strong>{product.actionDetail}</strong>
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </article>
  );
}

function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Store Operations / Overview"
        title="Fresh Food Operations"
        description="A real-time view of inventory health, expiry exposure and waste prevention."
      />

      <section className="metric-grid">
        <MetricCard
          label="Inventory Health"
          value="82%"
          change="4% better than last week"
          positive
          icon="box"
        />

        <MetricCard
          label="At-Risk Stock"
          value="18"
          change="6 items need attention today"
          icon="clock"
        />

        <MetricCard
          label="Today's Waste"
          value="₹12.4K"
          change="8% lower than yesterday"
          positive
          icon="waste"
        />

        <MetricCard
          label="Waste Prevented"
          value="₹3.2K"
          change="Estimated value protected"
          positive
          icon="leaf"
        />
      </section>

      <section className="category-section">
        <SectionHeader
          eyebrow="Fresh Categories"
          title="Category Health"
          action="View all categories"
        />

        <div className="category-grid">
          {[
            ["Dairy", "82%", "Healthy"],
            ["Fruits", "76%", "Watch"],
            ["Meat", "91%", "Healthy"],
            ["Bakery", "68%", "Attention"],
            ["Ready-to-Eat", "87%", "Healthy"],
          ].map(([name, percentage, status]) => (
            <div className="category-card" key={name}>
              <div className="category-icon">
                {name === "Dairy" ? "◉" : name === "Meat" ? "◆" : "◇"}
              </div>

              <div>
                <h3>{name}</h3>
                <strong>{percentage}</strong>
                <span> healthy stock</span>
              </div>

              <div className={`category-status ${status.toLowerCase()}`}>
                {status}
                <Icon name="arrow" size={13} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader
          eyebrow="Priority Fresh Items"
          title="Products Requiring Attention"
          action="Open expiry monitor"
        />

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>

      <section className="dashboard-two-column">
        <div className="panel">
          <PanelHeader
            eyebrow="Inventory Intelligence"
            title="Inventory Health"
            description="Current stock condition across fresh categories."
          />

          <div className="health-panel">
            <div className="health-ring">
              <div>
                <strong>82%</strong>
                <span>Healthy</span>
              </div>
            </div>

            <div className="health-list">
              <div>
                <span>
                  <i className="legend healthy"></i>
                  Healthy
                </span>
                <strong>72%</strong>
              </div>

              <div>
                <span>
                  <i className="legend watch"></i>
                  Watch
                </span>
                <strong>18%</strong>
              </div>

              <div>
                <span>
                  <i className="legend critical"></i>
                  Critical
                </span>
                <strong>10%</strong>
              </div>

              <p>
                <span>↑</span> Inventory condition improved
                from last week.
              </p>
            </div>
          </div>
        </div>

        <div className="panel">
          <PanelHeader
            eyebrow="Priority Queue"
            title="Actions Required"
            description="Recommended actions based on current risk."
          />

          <div className="action-list">
            {products.slice(0, 3).map((product) => (
              <div className="action-row" key={product.id}>
                <div
                  className={`action-status ${product.riskLevel.toLowerCase()}`}
                >
                  !
                </div>

                <div className="action-product">
                  <strong>{product.name}</strong>
                  <span>
                    {product.stock} {product.unit} · expires{" "}
                    {product.expiry.toLowerCase()}
                  </span>
                </div>

                <div className="action-result">
                  <strong>{product.action}</strong>
                  <span>{product.riskLevel} risk</span>
                </div>
              </div>
            ))}
          </div>

          <button className="outline-button full-width">
            Review all actions
            <Icon name="arrow" size={15} />
          </button>
        </div>
      </section>

      <section className="panel demand-panel">
        <PanelHeader
          eyebrow="Demand Intelligence"
          title="Stock vs Expected Demand"
          description="Identify potential overstock and shortage before they affect store operations."
        />

        <div className="chart-wrapper">
          <div className="chart-y">
            <span>40</span>
            <span>30</span>
            <span>20</span>
            <span>10</span>
            <span>0</span>
          </div>

          <div className="chart-main">
            <div className="chart-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <svg
              viewBox="0 0 900 250"
              preserveAspectRatio="none"
              className="chart-svg"
            >
              <polyline
                points="0,170 150,105 300,135 450,75 600,100 750,55 900,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />

              <polyline
                points="0,190 150,155 300,160 450,125 600,140 750,110 900,120"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="9 8"
              />
            </svg>

            <div className="chart-x">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        <div className="chart-footer">
          <div className="chart-legend">
            <span>
              <i className="solid"></i>
              Available Stock
            </span>

            <span>
              <i className="dashed"></i>
              Expected Demand
            </span>
          </div>

          <div className="chart-insight">
            <strong>Insight</strong>
            Current stock is 14% above expected demand.
          </div>
        </div>
      </section>

      <section className="dashboard-two-column">
        <div className="panel">
          <PanelHeader
            eyebrow="Risk Analysis"
            title="Expiry Exposure"
          />

          <div className="exposure-list">
            <ExposureRow
              label="Today"
              units="42 units"
              level="High"
              percentage="88%"
              type="critical"
            />

            <ExposureRow
              label="Tomorrow"
              units="31 units"
              level="Medium"
              percentage="62%"
              type="medium"
            />

            <ExposureRow
              label="2–3 days"
              units="58 units"
              level="Watch"
              percentage="45%"
              type="safe"
            />
          </div>
        </div>

        <div className="panel transfer-panel">
          <PanelHeader
            eyebrow="Network Opportunity"
            title="Transfer Opportunities"
          />

          <div className="transfer-route">
            <div className="store-node">
              <span>Source</span>
              <strong>Store 014</strong>
              <small>+24 units</small>
            </div>

            <div className="route-line">
              <span>→</span>
              <small>Potential waste avoided</small>
            </div>

            <div className="store-node">
              <span>Destination</span>
              <strong>Store 021</strong>
              <small>-18 units</small>
            </div>
          </div>

          <div className="transfer-footer">
            <div>
              <span>Estimated value protected</span>
              <strong>₹2,400</strong>
            </div>

            <button className="green-button">
              Review transfer
            </button>
          </div>
        </div>
      </section>

      <section className="impact-banner">
        <div>
          <span className="eyebrow">Sustainability Impact</span>
          <h2>Waste Prevention Performance</h2>
          <p>
            Estimated value protected through operational
            actions.
          </p>
        </div>

        <div className="impact-total">
          <span>This month</span>
          <strong>₹48,600</strong>
        </div>

        <div className="impact-stats">
          <div>
            <span>Units saved</span>
            <strong>1,284</strong>
            <small>↑ 12% vs last month</small>
          </div>

          <div>
            <span>Waste reduction</span>
            <strong>18.4%</strong>
            <small>↑ 4.2% improvement</small>
          </div>

          <div>
            <span>Actions completed</span>
            <strong>326</strong>
            <small>89% completion rate</small>
          </div>

          <div>
            <span>Potential exposed</span>
            <strong>₹8,240</strong>
            <small>Requires attention</small>
          </div>
        </div>
      </section>
    </>
  );
}

function InventoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Store Operations / Inventory"
        title="Inventory"
        description="Monitor fresh food stock, demand and expiry risk across the store."
        action="+ Add Product"
      />

      <section className="page-summary">
        <div>
          <span className="eyebrow">Live Inventory</span>
          <h2>Fresh Food Inventory</h2>
          <p>5 products currently monitored</p>
        </div>

        <div className="search-box">
          <Icon name="search" size={17} />
          <input placeholder="Search products..." />
        </div>
      </section>

      <div className="table-panel">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Expiry</th>
              <th>Risk</th>
              <th>Recommended action</th>
            </tr>
          </thead>

          <tbody>
            {[
              ["Fresh Milk", "Dairy", "24", "₹58", "Today", "High", "Discount"],
              ["Strawberries", "Fruits", "12", "₹180", "Tomorrow", "High", "Discount"],
              ["Chicken Breast", "Meat", "18", "₹320", "Today", "High", "Priority Sale"],
              ["Yogurt", "Dairy", "30", "₹45", "2 days", "Medium", "Promote"],
              ["Apples", "Fruits", "42", "₹140", "5 days", "Low", "Normal"],
            ].map((row) => (
              <tr key={row[0]}>
                <td>
                  <strong>{row[0]}</strong>
                </td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td>{row[4]}</td>
                <td>
                  <span
                    className={`table-risk ${row[5].toLowerCase()}`}
                  >
                    {row[5]}
                  </span>
                </td>
                <td>{row[6]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ExpiryPage() {
  const riskProducts = products.filter(
    (product) => product.risk >= 60
  );

  return (
    <>
      <PageHeader
        eyebrow="Store Operations / Risk"
        title="Expiry Risk"
        description="Identify products that may become waste soon."
      />

      <section className="risk-overview">
        <div className="risk-overview-card critical">
          <span>Critical today</span>
          <strong>42</strong>
          <small>units requiring immediate action</small>
        </div>

        <div className="risk-overview-card medium">
          <span>Tomorrow</span>
          <strong>31</strong>
          <small>units approaching expiry</small>
        </div>

        <div className="risk-overview-card safe">
          <span>2–3 days</span>
          <strong>58</strong>
          <small>units under monitoring</small>
        </div>
      </section>

      <section className="page-section-header">
        <div>
          <span className="eyebrow">Priority Queue</span>
          <h2>Products Requiring Attention</h2>
          <p>{riskProducts.length} products currently at risk</p>
        </div>
      </section>

      <div className="table-panel">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
              <th>Expiry</th>
              <th>Risk level</th>
              <th>Recommended action</th>
            </tr>
          </thead>

          <tbody>
            {riskProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <strong>{product.name}</strong>
                </td>
                <td>
                  {product.stock} {product.unit}
                </td>
                <td>{product.expiry}</td>
                <td>
                  <RiskBadge level={product.riskLevel} />
                </td>
                <td>
                  <strong>{product.action}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function WastePage() {
  return (
    <>
      <PageHeader
        eyebrow="Store Operations / Sustainability"
        title="Waste Management"
        description="Track food waste and identify opportunities to reduce losses."
        action="+ Record Waste"
      />

      <section className="metric-grid waste-metrics">
        <MetricCard
          label="Total Waste Records"
          value="4"
          change="Recent waste events"
          icon="waste"
        />

        <MetricCard
          label="Waste Value"
          value="₹2,268"
          change="Estimated product value lost"
          icon="chart"
        />

        <MetricCard
          label="Items Lost to Expiry"
          value="9"
          change="Units lost due to expiry"
          icon="clock"
        />

        <MetricCard
          label="Potential Saving"
          value="₹1,200"
          change="Estimated reduction opportunity"
          positive
          icon="leaf"
        />
      </section>

      <section className="page-section-header">
        <div>
          <span className="eyebrow">Waste Monitoring</span>
          <h2>Recent Waste Records</h2>
          <p>Latest recorded waste events</p>
        </div>
      </section>

      <div className="table-panel">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Reason</th>
              <th>Value</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {wasteRecords.map((record) => (
              <tr key={`${record.product}-${record.date}`}>
                <td>
                  <strong>{record.product}</strong>
                </td>
                <td>{record.quantity}</td>
                <td>{record.reason}</td>
                <td>{record.value}</td>
                <td>{record.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function TransfersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Store Operations / Network"
        title="Transfers"
        description="Move excess fresh stock to stores where demand is higher."
      />

      <section className="transfer-summary">
        <div>
          <span className="eyebrow">Network Intelligence</span>
          <h2>Transfer Opportunities</h2>
          <p>
            3 opportunities identified from current inventory
            and expected demand.
          </p>
        </div>

        <div className="transfer-value">
          <span>Potential value protected</span>
          <strong>₹2,400</strong>
        </div>
      </section>

      <div className="transfer-list">
        {transfers.map((transfer) => (
          <div className="transfer-card" key={transfer.product}>
            <div className="transfer-product">
              <div className="transfer-product-icon">
                <Icon name="box" size={20} />
              </div>

              <div>
                <strong>{transfer.product}</strong>
                <span>
                  {transfer.quantity} units available for
                  transfer
                </span>
              </div>
            </div>

            <div className="route">
              <strong>{transfer.from}</strong>
              <span>→</span>
              <strong>{transfer.to}</strong>
            </div>

            <div>
              <span className="transfer-label">Value</span>
              <strong>{transfer.value}</strong>
            </div>

            <span className="transfer-status">
              {transfer.status}
            </span>

            <button className="outline-button">
              Review
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function PageHeader({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <header className="page-header">
      <div>
        <div className="breadcrumb">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="page-header-actions">
        <button className="date-control">
          25 Nov 2026
        </button>

        {action && (
          <button className="primary-button">
            {action}
          </button>
        )}
      </div>
    </header>
  );
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="section-header">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>

      {action && (
        <button className="text-button">
          {action}
          <Icon name="arrow" size={14} />
        </button>
      )}
    </div>
  );
}

function PanelHeader({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="panel-header">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function ExposureRow({
  label,
  units,
  level,
  percentage,
  type,
}) {
  return (
    <div className="exposure-row">
      <div className="exposure-top">
        <div>
          <strong>{label}</strong>
          <span>{units}</span>
        </div>

        <b className={type}>{level}</b>
      </div>

      <div className="exposure-track">
        <div
          className={`exposure-fill ${type}`}
          style={{ width: percentage }}
        ></div>
      </div>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  function renderPage() {
    switch (activePage) {
      case "inventory":
        return <InventoryPage />;

      case "expiry":
        return <ExpiryPage />;

      case "waste":
        return <WastePage />;

      case "transfers":
        return <TransfersPage />;

      default:
        return <Dashboard />;
    }
  }

  const navItems = [
    {
      id: "dashboard",
      label: "Overview",
      icon: "grid",
    },
    {
      id: "inventory",
      label: "Inventory",
      icon: "box",
    },
    {
      id: "expiry",
      label: "Expiry Risk",
      icon: "clock",
      badge: "18",
    },
    {
      id: "waste",
      label: "Waste",
      icon: "waste",
    },
    {
      id: "transfers",
      label: "Transfers",
      icon: "transfer",
    },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">F</div>

          <div>
            <strong>FreshGuard</strong>
            <span>360 Operations</span>
          </div>
        </div>

        <div className="store-card">
          <div className="store-icon">
            <Icon name="grid" size={18} />
          </div>

          <div>
            <span>Current location</span>
            <strong>Store 014</strong>
          </div>

          <span className="store-chevron">⌄</span>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">OPERATIONS</span>

          <nav>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>

                {item.badge && (
                  <b className="nav-badge">{item.badge}</b>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">INTELLIGENCE</span>

          <button className="nav-item">
            <Icon name="chart" size={18} />
            <span>Analytics</span>
          </button>

          <button className="nav-item">
            <Icon name="report" size={18} />
            <span>Reports</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="system-card">
            <span className="online-dot"></span>

            <div>
              <strong>System operational</strong>
              <span>All services running</span>
            </div>
          </div>

          <button className="settings-item">
            <Icon name="settings" size={17} />
            Settings
          </button>
        </div>
      </aside>

      <main className="main-area">
        <div className="topbar">
          <div className="mobile-brand">
            <div className="brand-logo">F</div>
            <strong>FreshGuard</strong>
          </div>

          <div className="topbar-right">
            <button className="topbar-button">
              <Icon name="bell" size={18} />
              <span className="notification-dot"></span>
            </button>

            <div className="user-profile">
              <div className="user-avatar">VM</div>

              <div>
                <strong>Store Manager</strong>
                <span>Fresh Food Section</span>
              </div>
            </div>
          </div>
        </div>

        <div className="content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;