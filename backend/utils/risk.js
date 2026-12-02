function calculateRisk(expiryDays, stock) {
  if (expiryDays <= 0 && stock > 0) {
    return "High";
  }

  if (expiryDays <= 2 && stock >= 10) {
    return "High";
  }

  if (expiryDays <= 3) {
    return "Medium";
  }

  return "Low";
}

function getRecommendedAction(risk) {
  if (risk === "High") {
    return "Discount";
  }

  if (risk === "Medium") {
    return "Promote";
  }

  return "Normal";
}

module.exports = {
  calculateRisk,
  getRecommendedAction,
};