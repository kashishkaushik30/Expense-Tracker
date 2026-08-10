import { useState, useRef } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const titleRef = useRef(null);

  const handleAddExpense = () => {
    if (!title.trim() || !amount) {
      alert("Please fill all fields!");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
    };

    onAddExpense(newExpense);

    setTitle("");
    setAmount("");

    titleRef.current?.focus();
  };

  return (
    <div className="expense-form">
      <input
        ref={titleRef}
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount ₹"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="button" onClick={handleAddExpense}>
        Add Expense
      </button>
    </div>
  );
}

export default ExpenseForm;
