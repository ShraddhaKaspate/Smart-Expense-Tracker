import React from 'react';

function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <div className="card" id="expenses">
      <h3>All Expenses</h3>
      <ul>
        {expenses.map((e) => (
          <li key={e._id}>
            {e.amount} - {e.category}
            <div>
              <button className="edit-btn" onClick={() => onEdit(e)}>Edit</button>
              <button onClick={() => onDelete(e._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
