import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ expenses, total }) {
  const categoryMap = {};

  expenses.forEach(e => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + Number(e.amount);
  });

  const categories = Object.keys(categoryMap);
  const values = Object.values(categoryMap);

  let insight = "No insights yet";

  if (categories.length > 0) {
    let maxCategory = categories[0];
    let maxValue = categoryMap[maxCategory];

    categories.forEach(cat => {
      if (categoryMap[cat] > maxValue) {
        maxCategory = cat;
        maxValue = categoryMap[cat];
      }
    });

    const percent = total > 0 ? ((maxValue / total) * 100).toFixed(1) : 0;

    if (percent > 50) {
      insight = `⚠️ You are spending ${percent}% on ${maxCategory}`;
    } else {
      insight = `✅ Highest spending: ${maxCategory} (${percent}%)`;
    }
  }

  const data = {
    labels: categories,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#4CAF50",
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#9C27B0"
        ]
      }
    ]
  };

  return (
    <>
      <div className="card">
        <h3>Category Summary</h3>
        <ul>
          {categories.map(key => (
            <li key={key}>{key}: ₹ {categoryMap[key]}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Smart Insights</h3>
        <p>{insight}</p>
      </div>

      <div className="card" id="analytics">
        <h3>Expense Chart</h3>
        <div className="chart-container">
          {categories.length > 0 ? (
            <Pie data={data} key={JSON.stringify(data)} />
          ) : (
            <p>No data to display</p>
          )}
        </div>
      </div>
    </>
  );
}

export default ExpenseChart;
