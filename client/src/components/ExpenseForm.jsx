import React, { useState, useEffect } from 'react';

function ExpenseForm({ onSubmit, editData }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editData) {
      setAmount(editData.amount);
      setCategory(editData.category);
      setDescription(editData.description || '');
    } else {
      setAmount('');
      setCategory('');
      setDescription('');
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category) {
      alert("Enter required fields");
      return;
    }

    onSubmit({
      id: editData ? editData._id : null,
      amount: Number(amount),
      category,
      description
    });

    if (!editData) {
      setAmount('');
      setCategory('');
      setDescription('');
    }
  };

  return (
    <div className="card" id="add">
      <h2>Add / Update Expense</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          placeholder="Amount" 
        />
        <input 
          type="text" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
          placeholder="Category" 
        />
        <input 
          type="text" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Description" 
        />
        <button type="submit">
          {editData ? "Update Expense" : "Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
