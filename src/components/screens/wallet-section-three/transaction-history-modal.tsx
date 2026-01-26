import { useState, useMemo } from "react";
import { TransactionFilterEnum, TransactionTypeApiEnum, type TransactionFilter } from "../../../enums";
import type { GroupedTransactions, WalletHistoryItem } from "../../../models/wallet";
import { Modal } from "../../modals";
import FilterButtons from "./filter-buttons";
import TransactionList from "./transaction-list";

interface TransactionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: WalletHistoryItem[];
}

const TransactionHistoryModal = ({
  isOpen,
  onClose,
  transactions,
}: TransactionHistoryModalProps) => {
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

  const groupedTransactions = useMemo(() => {
    const groups: GroupedTransactions = {};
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



  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Transaction History">
      <div className="p-6">
        <FilterButtons activeFilter={filter} onFilterChange={setFilter} />
        <TransactionList
          groupedTransactions={groupedTransactions}
          isEmpty={filteredTransactions.length === 0}
          className="max-h-[60vh] overflow-y-auto"
        />
      </div>
    </Modal>
  );
};

export default TransactionHistoryModal;
