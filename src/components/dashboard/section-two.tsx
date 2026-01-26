import type { UserDetailsData } from "../../models/wallet"
import CardBalanceAndMonthlyIncome from "../screens/wallet-section-two.tsx/card-monthly-inc"

export interface UserDetailsProps {
  userDetails?: UserDetailsData;
  userDetailsLoading: boolean;
}

const SectionTwo = ({ userDetails, userDetailsLoading }: UserDetailsProps) => {
  return (
    <div className="h-full flex flex-col">
      <CardBalanceAndMonthlyIncome
        firstName={userDetails?.firstName}
        lastName={userDetails?.lastName}
        isLoading={userDetailsLoading}
      />
    </div>
  );
}

export default SectionTwo