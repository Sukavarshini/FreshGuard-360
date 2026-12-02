function SummaryCard({ title, value, description }) {
  return (
    <div className="summary-card">
      <p>{title}</p>
      <h2>{value}</h2>
      <span>{description}</span>
    </div>
  );
}

export default SummaryCard;