// types.transaction.ts
type TransactionType = "income" | "expense";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}
export type { TransactionType, Transaction };
