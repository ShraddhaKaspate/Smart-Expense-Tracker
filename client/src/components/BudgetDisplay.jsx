import React, { useState } from 'react';

function BudgetDisplay({ total, budget, setBudget }) {
  const [inputVal, setInputVal] = useState('');

  const handleSetBudget = () => {
    setBudget(Number(inputVal));
  };

  let budgetWarning = "";
  let percent = 0;
  let fillColor = "green";

  if (budget > 0) {
    percent = ((total / budget) * 100).toFixed(1);
    if (percent > 100) {
      budgetWarning = "⚠️ Budget exceeded!";
      fillColor = "darkred";
    } else if (percent > 80) {
      budgetWarning = "⚠️ Near budget limit!";
      fillColor = "orange";
    }
  }

  const safePercent = Math.min(percent, 100);

  return (
    <>
      <div className="card">
        <h3>Total Expense: ₹ <span>{total}</span></h3>
        <p className="warning">{budgetWarning}</p>
      </div>

      <div className="card" id="budget">
        <h3>Monthly Budget</h3>
        <input 
          type="number" 
          value={inputVal} 
          onChange={(e) => setInputVal(e.target.value)} 
          placeholder="Enter budget" 
        />
        <button onClick={handleSetBudget}>Set Budget</button>

        <p>Used: <span>{budget > 0 ? `${percent}% used (${total} / ${budget})` : '0%'}</span></p>

        <div className="progress-bar">
          <div 
            id="progressFill" 
            style={{ width: `${budget > 0 ? safePercent : 0}%`, background: fillColor }}
          ></div>
        </div>
      </div>
    </>
  );
}

export default BudgetDisplay;
