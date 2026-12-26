// components/EmptyTransaction.tsx
const EmptyTransaction = () => {
  return (
    <div className="card mt-4 p-3 text-center">
        <span className="fs-2"><i className="bi bi-exclamation-circle text-danger"></i></span>
      <h3 className="card-title fw-bold">No Transactions yet</h3>
      <p className="card-text text-secondary small">
        You haven't added any transactions. Start by adding your first income or
        expense.
      </p>
    </div>
  );
};

export default EmptyTransaction;
