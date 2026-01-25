import type { SectionThreeProps } from "../../models/wallet";
import Transactions from "../screens/wallet-section-three/transactions";



const SectionThree = ({ transactions, isLoading }: SectionThreeProps) => {
  return (
    <div className="h-full">
      <Transactions transactions={transactions} isLoading={isLoading} />
    </div>
  );
};

export default SectionThree;