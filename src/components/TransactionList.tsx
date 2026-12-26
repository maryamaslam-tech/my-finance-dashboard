// components/TransactionList.tsx
import type { Transaction } from "../types/transaction";
// const TransactionList = (transactions : Transaction[]) => {

type TransactionListProps = {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
};

const TransactionList = ({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) => {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="card mt-4 p-3">
      <h3 className="card-title fw-bold">Recent Transactions</h3>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th scope="col">Transaction</th>
              <th className="text-center " scope="col">
                Type
              </th>
              <th className="text-end" scope="col">
                Amount
              </th>
              <th className="text-end" scope="col">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>
                  <div className="fw-semibold mb-1">{transaction.title}</div>

                  <div className="text-muted small">
                    {transaction.category} · {transaction.date}
                  </div>
                </td>

                <td className="text-capitalize text-center">
                  <span
                    className={`badge ${
                      transaction.type === "income" ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {transaction.type}
                  </span>
                </td>

                <td className="text-end">
                  <span
                    className={`fw-bold small ${
                      transaction.type === "income"
                        ? "text-success"
                        : "text-danger"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatAmount(transaction.amount)}
                  </span>
                </td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => onDeleteTransaction(transaction.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
