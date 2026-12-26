import { useState } from "react";
// import { Transactions } from "./data/transactions";
import FinanceStats from "./components/FinanceStats";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import type { Transaction } from "./types/transaction";
import EmptyTransaction from "./components/EmptyTransaction";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const income = transactions.filter(
    (transaction) => transaction.type === "income",
  );
  const expense = transactions.filter(
    (transaction) => transaction.type === "expense",
  );
  const totalIncome = income.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const totalExpense = expense.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const balance = totalIncome - totalExpense;

  const addTransaction = (transaction: Transaction) => {
    setTransactions((preTransaction) => [...preTransaction, transaction]);
  };

  const deleteTransaction = (id: number) => {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id),
    );
  };
  return (
    <div className=" p-3 card shadow rounded font">
      <h3 className="fs-2 fw-bold">My Finance Dashboard</h3>
      <hr />
      <div className="row g-3">
        <div className="col-12 col-lg-4">
          <FinanceStats
            count={balance}
            title={"Available Balance"}
            color="bg-dark text-white"
          />
        </div>
        <div className="col-6 col-lg-4">
          <FinanceStats
            count={totalIncome}
            title={"Total Income"}
            color="bg-success text-white"
          />
        </div>
        <div className="col-6 col-lg-4">
          <FinanceStats
            count={totalExpense}
            title="Total Expenses"
            color="bg-danger text-white"
          />
        </div>
      </div>
      {/* {TransactionList({transactions})} */}
      <div className="row g-3">
        <div className="col-lg-4">
          <TransactionForm onAddTransaction={addTransaction} />
        </div>
        <div className="col-lg-8">
          {transactions.length === 0 ? (
            <EmptyTransaction />
          ) : (
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={deleteTransaction}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
