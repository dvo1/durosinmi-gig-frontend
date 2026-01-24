import AvailableBalance from "../screens/wallet-section-one/available-balance";
import NewPaymentReceived from "../screens/wallet-section-one/new-payment-received";

const SectionOne = () => {
  return (
    <div className="h-full flex flex-col">
      <AvailableBalance />
      <NewPaymentReceived />
    </div>
  );
};

export default SectionOne;
