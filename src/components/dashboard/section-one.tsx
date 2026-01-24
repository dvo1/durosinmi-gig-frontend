import AvailableBalance from "../screens/wallet-section-one/available-balance";
import NewPaymentReceived from "../screens/wallet-section-one/new-payment-received";

const SectionOne = () => {
  return (
    <div className="h-full flex flex-col">
      <AvailableBalance />
      <div className="flex-1 flex flex-col mt-6">
        <NewPaymentReceived />
      </div>
    </div>
  );
};

export default SectionOne;
