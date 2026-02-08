export const linearRegressionPredict = (values) => {
  if (values.length === 0) {
    return 0;
  }

  if (values.length === 1) {
    return values[0];
  }

  const n = values.length;
  const xValues = values.map((_, index) => index);
  const xMean = xValues.reduce((sum, value) => sum + value, 0) / n;
  const yMean = values.reduce((sum, value) => sum + value, 0) / n;

  let numerator = 0;
  let denominator = 0;
  xValues.forEach((x, index) => {
    numerator += (x - xMean) * (values[index] - yMean);
    denominator += (x - xMean) ** 2;
  });

  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = yMean - slope * xMean;

  return slope * n + intercept;
};

export const formatTrendInsights = ({ currentMonthTotals, previousMonthTotals }) => {
  const suggestions = [];
  Object.entries(currentMonthTotals).forEach(([category, total]) => {
    const previous = previousMonthTotals[category] || 0;
    if (previous === 0 && total > 0) {
      suggestions.push(`You started spending on ${category} this month.`);
      return;
    }

    const change = previous ? ((total - previous) / previous) * 100 : 0;
    if (change >= 20) {
      suggestions.push(
        `You spent ${Math.round(change)}% more on ${category} this month compared to last month.`
      );
    }
  });

  if (!suggestions.length) {
    suggestions.push("Your spending patterns are stable compared to last month.");
  }

  return suggestions;
};
