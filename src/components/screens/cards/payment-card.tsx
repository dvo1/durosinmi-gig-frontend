import type { PaymentCardData } from "../../../models/wallet";
import { formatCurrency } from "../../../utils/helpers";
import { WalletCarIcon } from "../../svg/wallet-icons";



const PaymentCard = ({ companyName, amount, time }: PaymentCardData) => {


  return (
    <div className="bg-white rounded-xl p-4 min-w-[140px] flex flex-col gap-3 shadow-sm">
      <div className="flex items-center justify-center">
        <WalletCarIcon />
      </div>
      <div className="text-center">
        <p className="text-xs text-text-muted mb-1">{companyName}</p>
        <p className="text-sm font-bold text-text-dark">{formatCurrency(amount)}</p>
        <p className="text-[10px] text-text-muted mt-1">{time}</p>
      </div>
    </div>
  );
};

export default PaymentCard;
