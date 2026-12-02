const categories = [
  {
    name: "Dairy",
    icon: "◉",
    health: "82%",
    status: "Healthy",
    statusClass: "healthy",
  },
  {
    name: "Fruits",
    icon: "●",
    health: "76%",
    status: "Watch",
    statusClass: "watch",
  },
  {
    name: "Meat",
    icon: "◆",
    health: "91%",
    status: "Healthy",
    statusClass: "healthy",
  },
  {
    name: "Bakery",
    icon: "◇",
    health: "68%",
    status: "Attention",
    statusClass: "critical",
  },
  {
    name: "Ready-to-Eat",
    icon: "▣",
    health: "87%",
    status: "Healthy",
    statusClass: "healthy",
  },
];

function CategoryStrip() {
  return (
    <section className="category-section">
      <div className="section-intro">
        <div>
          <span className="eyebrow">Fresh Categories</span>
          <h2>Category Health</h2>
        </div>

        <button className="small-action">View all categories →</button>
      </div>

      <div className="category-strip">
        {categories.map((category) => (
          <button className="category-card" key={category.name}>
            <div className="category-icon">{category.icon}</div>

            <div className="category-info">
              <strong>{category.name}</strong>

              <span>{category.health} healthy stock</span>
            </div>

            <span className={`category-status ${category.statusClass}`}>
              {category.status}
            </span>

            <span className="category-arrow">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryStrip;