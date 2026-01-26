import { useState, useMemo } from "react";
import { TransactionFilterEnum, TransactionTypeApiEnum, type TransactionFilter } from "../../../enums";
import type { GroupedTransactions, SectionThreeProps } from "../../../models/wallet";
import TransactionsSkeleton from "../../skeletons/transaction-skeleton";
import FilterButtons from "./filter-buttons";

import TransactionHistoryModal from "./transaction-history-modal";
import TransactionList from "./transaction-list";

const MAX_DISPLAY_ITEMS = 5;

const Transactions = ({ transactions, isLoading }: SectionThreeProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<TransactionFilter>(TransactionFilterEnum.ALL);

  const filteredTransactions = useMemo(() => {
    if (filter === TransactionFilterEnum.ALL) return transactions;
    if (filter === TransactionFilterEnum.INCOME) {
      return transactions.filter((t) => t.transType === TransactionTypeApiEnum.CREDIT);
    }
    if (filter === TransactionFilterEnum.WITHDRAWAL) {
      return transactions.filter((t) => t.transType === TransactionTypeApiEnum.DEBIT);
    }
    return transactions;
  }, [filter, transactions]);

  // did limitedTrasactin so not to display all transactions on the wallet dashboard
  const limitedTransactions = useMemo(() => {
    return filteredTransactions.slice(0, MAX_DISPLAY_ITEMS);
  }, [filteredTransactions]);

  const groupedTransactions = useMemo(() => {
    const groups: GroupedTransactions = {};
    limitedTransactions.forEach((transaction) => {
      const dateParts = transaction.date.split(" ");
      const dateKey = dateParts.slice(0, 4).join(" ");
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });
    return groups;
  }, [limitedTransactions]);

  if (isLoading) {
    return <TransactionsSkeleton />;
  }

  return (
    <>
      <div className="bg-white rounded-2xl p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-text-dark">Transactions</h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-sm text-text-muted hover:text-text-dark cursor-pointer"
          >
            View all
          </button>
        </div>

        <FilterButtons activeFilter={filter} onFilterChange={setFilter} />

        <TransactionList
          groupedTransactions={groupedTransactions}
          isEmpty={filteredTransactions.length === 0}
          className="flex-1 overflow-y-auto"
        />
      </div>

 {/* this is fr 'VIEW ALL', i did this so that user is able to view all transations since i shortened it for the transaction history on the dashboard(limited to 5) */}
      <TransactionHistoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transactions={transactions}
      />
    </>
  );
};

export default Transactions;
