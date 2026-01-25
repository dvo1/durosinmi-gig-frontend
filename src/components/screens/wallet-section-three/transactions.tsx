import { useState, useMemo } from "react";
import { TransactionFilterEnum, type TransactionFilter } from "../../../enums";
import { filterOptions } from "../../../data";
import type { WalletHistoryItem } from "../../../models/wallet";
import TransactionItem from "./transaction-item";
import TransactionsSkeleton from "../../skeletons/transaction-skeleton";

interface TransactionsProps {
  transactions: WalletHistoryItem[];
  isLoading: boolean;
}

const Transactions = ({ transactions, isLoading }: TransactionsProps) => {
  const [activeFilter, setActiveFilter] =
    useState<TransactionFilter>(TransactionFilterEnum.ALL);

  const filteredTransactions = useMemo(() => {
    if (activeFilter === TransactionFilterEnum.ALL) return transactions;
    if (activeFilter === TransactionFilterEnum.INCOME) {
      return transactions.filter((t) => t.transType === "Credit");
    }
    if (activeFilter === TransactionFilterEnum.WITHDRAWAL) {
      return transactions.filter((t) => t.transType === "Debit");
    }
    return transactions;
  }, [activeFilter, transactions]);

  const groupedTransactions = useMemo(() => {
    const groups: { [key: string]: WalletHistoryItem[] } = {};
    filteredTransactions.forEach((transaction) => {
      const dateParts = transaction.date.split(" ");
      const dateKey = dateParts.slice(0, 4).join(" ");
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });
    return groups;
  }, [filteredTransactions]);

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

  if (isLoading) {
    return <TransactionsSkeleton />;
  }

  return (
    <div className="bg-white rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-dark">Transactions</h3>
        <button className="text-sm text-text-muted hover:text-text-dark">
          View all
        </button>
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

        {transactions.length === 0 && (
          <p className="text-sm text-text-muted text-center py-8">
            No transactions found
          </p>
        )}
      </div>
    </div>
  );
};

export default Transactions;
