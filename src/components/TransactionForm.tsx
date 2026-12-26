// components/TransactionForm.tsx
import { useState, type SubmitEvent } from "react";
import type { Transaction, TransactionType } from "../types/transaction";
type TransactionFormProps = {
  onAddTransaction: (transaction: Transaction) => void;
};

const TransactionForm = ({ onAddTransaction }: TransactionFormProps) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
    setType("expense");
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const titleTrimmed = title.trim();
    const amountTrimmed = amount.trim();
    const categoryTrimmed = category.trim();
    const dateTrimmed = date.trim();
    if (!titleTrimmed || !amountTrimmed || !categoryTrimmed || !dateTrimmed) {
      alert("Please fill in all fields.");
      return;
    }
    const amountNo = Number(amountTrimmed);
    if (!Number.isFinite(amountNo) || amountNo <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    if (type !== "income" && type !== "expense") {
      alert("Please select a valid transaction type.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      title: titleTrimmed,
      amount: amountNo,
      type,
      category: categoryTrimmed,
      date: dateTrimmed,
    };
    onAddTransaction(newTransaction);
    resetForm();
  };

  return (
    <div className="card mt-4 p-3">
      <h3 className="card-title fw-bold">Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter transaction title"
            required
          />
        </div>
        <div className="row g-2">
          <div className="mb-3 col-6">
            <label htmlFor="amount" className="form-label">
              Amount
            </label>
            <input
              type="number"
              className="form-control"
              id="amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              required
            />
          </div>
          <div className="mb-3 col-6">
            <label htmlFor="type" className="form-label">
              Type
            </label>
            <select
              className="form-select"
              id="type"
              value={type}
              onChange={(event) =>
                setType(event.target.value as TransactionType)
              }
              required
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>
        <div className="row g-2">
          <div className="mb-3 col-6">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <input
              type="text"
              className="form-control"
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="Enter category"
              required
            />
          </div>
          <div className="mb-3 col-6">
            <label htmlFor="date" className="form-label">
              Date
            </label>
            <input
              type="date"
              className="form-control"
              id="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="text-end">
          <button type="submit" className="btn btn-dark mt-3">
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
