// components/FinanceStats.tsx
type StatProps = {
  count: number;
  title: string;
  color?: string;
};
function FinanceStats({ count, title, color = "bg-light" }: StatProps) {
  const formattedAmount = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 2,
  }).format(count);
  return (
    <div className={`card shadow h-100 ${color}`}>
      <div className="card-body ">
        <h2 className="card-title fs-4">{formattedAmount}</h2>
        <span className="card-text small ">{title}</span>
      </div>
    </div>
  );
}

export default FinanceStats;
