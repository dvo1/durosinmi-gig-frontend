import { useState, useMemo } from "react";
import { TransactionFilterEnum, type TransactionFilter } from "../../../enums";
import { filterOptions, transactionsData } from "../../../data";
import TransactionItem from "./transaction-item";

const Transactions = () => {
  const [activeFilter, setActiveFilter] = useState<TransactionFilter>(TransactionFilterEnum.ALL);

  const filteredTransactions = useMemo(() => {
    if (activeFilter === TransactionFilterEnum.ALL) return transactionsData;
    return transactionsData.filter((t) => t.type === activeFilter);
  }, [activeFilter, transactionsData]);

  

  const groupedTransactions = useMemo(() => {
    const groups: { [key: string]: typeof transactionsData } = {};
    filteredTransactions.forEach((transaction) => {
      const dateKey = transaction.date;
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });
    return groups;
  }, [filteredTransactions]);

  const formatDateHeader = (date: string) => {
    const today = "27 June 2023";
    if (date === today) return "Today";
    return date;
  };

  return (
    <div className="bg-white rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-dark">Transactions</h3>
        <button className="text-sm text-text-muted hover:text-text-dark">View all</button>
      </div>

      <div className="flex gap-2 mb-4">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setActiveFilter(option.value)}
            className={`px-4 py-2 rounded text-xs font-medium transition-colors ${
              activeFilter === option.value
                ? "bg-text-dark text-white"
                : "bg-gray-100 text-text-muted hover:bg-gray-200"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {Object.entries(groupedTransactions).map(([date, transactions]) => (
          <div key={date} className="mb-4">
            <p className="text-xs font-medium text-text-dark mb-2">{formatDateHeader(date)}</p>
            <div className="divide-y divide-gray-100">
              {transactions.map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transactions;
