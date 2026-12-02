const transferRequests = [
  {
    product: "Fresh Milk",
    quantity: 10,
    from: "Store A",
    to: "Store B",
    status: "Pending",
  },
  {
    product: "Yogurt",
    quantity: 12,
    from: "Store C",
    to: "Store A",
    status: "Approved",
  },
  {
    product: "Strawberries",
    quantity: 6,
    from: "Store B",
    to: "Store C",
    status: "Pending",
  },
];

function Transfers() {
  return (
    <div>
      <header className="page-header">
        <div>
          <p className="welcome">Store Operations</p>
          <h1>Stock Transfers</h1>
          <p className="page-description">
            Move excess stock between stores before it becomes waste.
          </p>
        </div>

        <button className="primary-button">
          + Create Transfer
        </button>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <p>Pending Transfers</p>
          <h2>2</h2>
          <span>Waiting for approval</span>
        </div>

        <div className="summary-card">
          <p>Approved</p>
          <h2>1</h2>
          <span>Ready for movement</span>
        </div>

        <div className="summary-card">
          <p>Units Moving</p>
          <h2>28</h2>
          <span>Across stores</span>
        </div>

        <div className="summary-card">
          <p>Waste Prevented</p>
          <h2>₹2,400</h2>
          <span>Estimated product value</span>
        </div>
      </section>

      <section className="inventory-card">
        <div className="inventory-toolbar">
          <div>
            <h2>Transfer Requests</h2>
            <p>Recent stock movement requests</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>From</th>
                <th>To</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transferRequests.map((transfer, index) => (
                <tr key={`${transfer.product}-${index}`}>
                  <td>
                    <strong>{transfer.product}</strong>
                  </td>

                  <td>{transfer.quantity}</td>

                  <td>{transfer.from}</td>

                  <td>{transfer.to}</td>

                  <td>
                    <span
                      className={`inventory-risk ${
                        transfer.status === "Approved"
                          ? "low"
                          : "medium"
                      }`}
                    >
                      {transfer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Transfers;