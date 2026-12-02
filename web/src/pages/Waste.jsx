const wasteRecords = [
  {
    product: "Fresh Milk",
    quantity: 6,
    reason: "Expired",
    value: 348,
    date: "Today",
  },
  {
    product: "Bananas",
    quantity: 8,
    reason: "Damaged",
    value: 240,
    date: "Yesterday",
  },
  {
    product: "Chicken Breast",
    quantity: 3,
    reason: "Expired",
    value: 960,
    date: "Yesterday",
  },
  {
    product: "Strawberries",
    quantity: 4,
    reason: "Quality Issue",
    value: 720,
    date: "2 days ago",
  },
];

function Waste() {
  const totalWasteValue = wasteRecords.reduce(
    (total, record) => total + record.value,
    0
  );

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="welcome">Store Operations</p>
          <h1>Waste Management</h1>
          <p className="page-description">
            Track food waste and identify opportunities to reduce losses.
          </p>
        </div>

        <button className="primary-button">
          + Record Waste
        </button>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <p>Total Waste Records</p>
          <h2>{wasteRecords.length}</h2>
          <span>Recent waste events</span>
        </div>

        <div className="summary-card">
          <p>Waste Value</p>
          <h2>₹{totalWasteValue}</h2>
          <span>Estimated product value lost</span>
        </div>

        <div className="summary-card">
          <p>Expired Items</p>
          <h2>9</h2>
          <span>Items lost due to expiry</span>
        </div>

        <div className="summary-card">
          <p>Potential Saving</p>
          <h2>₹1,200</h2>
          <span>Estimated reduction opportunity</span>
        </div>
      </section>

      <section className="inventory-card">
        <div className="inventory-toolbar">
          <div>
            <h2>Recent Waste Records</h2>
            <p>Latest recorded waste events</p>
          </div>
        </div>

        <div className="table-container">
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
              {wasteRecords.map((record, index) => (
                <tr key={`${record.product}-${index}`}>
                  <td>
                    <strong>{record.product}</strong>
                  </td>

                  <td>{record.quantity}</td>

                  <td>{record.reason}</td>

                  <td>₹{record.value}</td>

                  <td>{record.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Waste;