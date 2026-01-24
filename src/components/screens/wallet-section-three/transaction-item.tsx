import type { Transaction } from "../../../models/wallet";
import { TransactionTypeEnum } from "../../../enums";
import { formatCurrency } from "../../../utils/helpers";
import { TransactionIcon } from "../../svg/wallet-icons";

interface TransactionItemProps {
  transaction: Transaction;
}

const TransactionItem = ({ transaction }: TransactionItemProps) => {
  const isIncome = transaction.type === TransactionTypeEnum.INCOME;

  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <TransactionIcon />
        <div>
          <p className="text-sm font-medium text-text-dark">{transaction.title}</p>
          <p className="text-xs text-text-muted">
            {transaction.date} at {transaction.time}
          </p>
        </div>
      </div>
      <p className={`text-sm font-semibold ${isIncome ? "text-green-500" : "text-red-500"}`}>
        {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
      </p>
    </div>
  );
};

export default TransactionItem;
