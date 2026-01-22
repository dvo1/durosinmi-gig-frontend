import React from "react";
import connector from "../../../assets/images/connector.png";

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  togglePosition?: "left" | "right";
  connectorPosition?: "left" | "right";
}

const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  description,
  togglePosition = "left",
  connectorPosition,
}) => {
  return (
    <div className="relative">
      {/* Connector */}
      {connectorPosition && (
        <img
          src={connector}
          alt=""
          className={`absolute top-1/2 -translate-y-1/2 w-12 md:w-16 ${
            connectorPosition === "right"
              ? "left-full"
              : "right-full rotate-180"
          }`}
        />
      )}
      <div className="bg-mobile-dark-bg rounded-2xl p-4 w-[160px] md:w-[180px]">
        <div className="bg-white rounded-lg w-10 h-10 flex items-center justify-center mb-3">
          {icon}
        </div>
        <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
        <p className="text-gray-400 text-xs mb-3">{description}</p>
        <div
          className={`flex items-center ${
            togglePosition === "right" ? "justify-end" : "justify-start"
          }`}
        >
          <div className="w-10 h-5 bg-gray-600 rounded-full relative">
            <span
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                togglePosition === "right" ? "right-0.5" : "left-0.5"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const BusIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="4" y="3" width="16" height="16" rx="2" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="4" y1="9" x2="20" y2="9" stroke="#1a1a1a" strokeWidth="2" />
    <circle cx="7.5" cy="15.5" r="1.5" fill="#1a1a1a" />
    <circle cx="16.5" cy="15.5" r="1.5" fill="#1a1a1a" />
    <line x1="4" y1="21" x2="8" y2="21" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="16" y1="21" x2="20" y2="21" stroke="#1a1a1a" strokeWidth="2" />
  </svg>
);

const SeatIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4"
      stroke="#1a1a1a"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="4" y="11" width="16" height="6" rx="2" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="7" y1="17" x2="7" y2="20" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
    <line x1="17" y1="17" x2="17" y2="20" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PaymentIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="5" width="20" height="14" rx="2" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="2" y1="10" x2="22" y2="10" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="6" y1="15" x2="10" y2="15" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MobileContent = () => {
  return (
    <div className="relative flex justify-center items-center py-8 md:py-12 px-4">
     
      <div className="bg-mobile-dark-bg rounded-[24px] w-[280px] md:w-[490px] h-[400px] md:h-[600px]" />

      {/* Left Cards */}
      <div className="hidden md:block absolute left-[12%] 2xl:left-[25%] top-24">
        <InfoCard
          icon={<BusIcon />}
          title="Select a Bus"
          description="Toggle this to show you how to select a bus"
          togglePosition="left"
          connectorPosition="right"
        />
      </div>
      <div className="hidden md:block absolute left-[12%] 2xl:left-[25%] bottom-40">
        <InfoCard
          icon={<SeatIcon />}
          title="Book a Seat"
          description="Toggle this to show you how to select a seat"
          togglePosition="left"
          connectorPosition="right"
        />
      </div>

      {/* Right Card */}
      <div className="hidden md:block absolute right-[12%] 2xl:right-[25%] top-1/2 -translate-y-1/2">
        <InfoCard
          icon={<PaymentIcon />}
          title="Make Payment"
          description="Toggle this to show you how to make payment"
          togglePosition="right"
          connectorPosition="left"
        />
      </div>

      {/* Mobile View Cards */}
      <div className="md:hidden absolute -bottom-48 left-0 right-0 flex justify-center gap-4 flex-wrap px-4">
        <InfoCard
          icon={<BusIcon />}
          title="Select a Bus"
          description="Toggle this to show you how to select a bus"
          togglePosition="left"
        />
        <InfoCard
          icon={<SeatIcon />}
          title="Book a Seat"
          description="Toggle this to show you how to select a seat"
          togglePosition="left"
        />
        <InfoCard
          icon={<PaymentIcon />}
          title="Make Payment"
          description="Toggle this to show you how to make payment"
          togglePosition="right"
        />
      </div>
    </div>
  );
};

export default MobileContent;
