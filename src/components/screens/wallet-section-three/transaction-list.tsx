import type { TransactionListProps } from "../../../models/wallet";
import TransactionItem from "./transaction-item";


const formatDateHeader = (date: string) => {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (date === today) return "Today";
  return date;
};

const TransactionList = ({
  groupedTransactions,
  isEmpty,
  className = "",
}: TransactionListProps) => {
  if (isEmpty ) {
    return (
      <p className="text-sm text-text-muted text-center py-8">
        No transactions found
      </p>
    );
  }

  return (
    <div className={className}>
      {Object.entries(groupedTransactions).map(([date, items]) => (
        <div key={date} className="mb-4">
          <p className="text-xs font-medium text-text-dark mb-2">
            {formatDateHeader(date)}
          </p>
          <div className="divide-y divide-gray-100">
            {items.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
