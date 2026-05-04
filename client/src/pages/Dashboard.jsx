import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import BudgetDisplay from '../components/BudgetDisplay';
import ExpenseList from '../components/ExpenseList';
import ExpenseChart from '../components/ExpenseChart';

const API = "http://localhost:5000/api/expenses";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [editExpenseData, setEditExpenseData] = useState(null);
  const navigate = useNavigate();

  const fetchExpenses = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.error("Failed to fetch expenses", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate('/login');
      return;
    }
    fetchExpenses();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate('/login');
  };

  const total = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

  const handleAddOrUpdate = async (expense) => {
    if (expense.id) {
      // Update
      await fetch(`${API}/${expense.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense)
      });
      setEditExpenseData(null);
    } else {
      // Add
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense)
      });
    }
    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });
    fetchExpenses();
  };

  const handleEdit = (expense) => {
    setEditExpenseData(expense);
  };

  return (
    <div>
      <header className="main-header">
        <h1>💰 Smart Expense Tracker</h1>
        <p>Track • Analyze • Improve</p>
      </header>

      <nav className="navbar">
        <div className="nav-links">
          <a href="#add">Add</a>
          <a href="#budget">Budget</a>
          <a href="#analytics">Analytics</a>
          <a href="#expenses">Expenses</a>
          <a href="#" onClick={handleLogout} style={{ color: '#ff6666' }}>Logout</a>
        </div>
      </nav>

      <div className="container">
        <ExpenseForm 
          onSubmit={handleAddOrUpdate} 
          editData={editExpenseData} 
        />
        
        <BudgetDisplay 
          total={total} 
          budget={budget} 
          setBudget={setBudget} 
        />

        <ExpenseChart expenses={expenses} total={total} />

        <ExpenseList 
          expenses={expenses} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      </div>

      <footer className="footer">
        <p>© 2026 Expense Tracker | Built with React ❤️ </p>
      </footer>
    </div>
  );
}

export default Dashboard;
