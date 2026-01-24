import SectionOne from "../components/dashboard/section-one";
import SectionThree from "../components/dashboard/section-three";
import SectionTwo from "../components/dashboard/section-two";

const Wallet: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-semibold font-secondary  text-text-dark mb-2">
        Wallet
      </h1>
      <p className="text-text-muted text-sm">
        Check your wallet balance here and transactions
      </p>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="h-full">
          <SectionOne />
        </div>

        <div className="h-full">
          <SectionTwo />
        </div>

        <div className="h-full">
          <SectionThree />
        </div>
      </div>
    </div>
  );
};

export default Wallet;
