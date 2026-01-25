import type { WalletHistoryItem } from "../../../models/wallet";
import { TransactionIcon } from "../../svg/wallet-icons";

interface TransactionItemProps {
  transaction: WalletHistoryItem;
}

const TransactionItem = ({ transaction }: TransactionItemProps) => {
  const isCredit = transaction.transType === "Credit";
  const amountColor =
    transaction.amountColour === "Green" ? "text-green-500" : "text-red-500";

  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <TransactionIcon />
        <div>
          <p className="text-sm font-medium text-text-dark">
            {transaction.transactionDesc}
          </p>
          <p className="text-xs text-text-muted">{transaction.date}</p>
        </div>
      </div>
      <p className={`text-sm font-semibold ${amountColor}`}>
        {isCredit && !transaction.amount.startsWith("+") ? "+" : ""}
        {transaction.amount}
      </p>
    </div>
  );
};

export default TransactionItem;
