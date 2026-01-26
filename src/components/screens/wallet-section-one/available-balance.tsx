import { formatCurrency } from "../../../utils/helpers";
import { WithdrawIcon, TransferIcon } from "../../svg/wallet-icons";
import SpendingProgress from "../../ui/spending-progress";


// Mock data - API endpoints not provided for balance/spending data
const MOCK_BALANCE = 234000000;
const spendingData = {
  income: 700000,
  withdrawal: 300000,
};

const AvailableBalance = () => {
  const selectedPeriod = "Monthly";

  return (
    <div className="bg-white rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-light-rose-bg rounded-full" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 bg-light-rose-bg rounded-full" />
      <div className="pb-6">
        <p className="text-sm text-text-muted mb-2">Available Balance</p>
        <h2 className="text-3xl font-bold text-text-dark">{formatCurrency(MOCK_BALANCE)}</h2>

        <div className="flex gap-4 mt-4">
          <button className="flex flex-col items-center gap-1 cursor-pointer">
            <WithdrawIcon />
            <span className="text-xs text-text-muted">Withdraw</span>
          </button>
          <button className="flex flex-col items-center gap-1 cursor-pointer">
            <TransferIcon />
            <span className="text-xs text-text-muted">Transfer</span>
          </button>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-300" />


      <div className="pt-6">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-medium text-text-dark">Spendings</p>
          <button className="text-sm text-text-muted flex items-center gap-1 cursor-pointer">
            {selectedPeriod}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <SpendingProgress
          income={spendingData.income}
          withdrawal={spendingData.withdrawal}
        />
      </div>
    </div>
  );
};

export default AvailableBalance;
