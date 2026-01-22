import React, { useState } from "react";
import connector from "../../../assets/images/connector.png";
import { PaymentIcon, SeatIcon, BusIcon } from "../../svg/mobile-icons";
import type { InfoCardProps } from "../../../models/mobile-app";
import mobile from "../../../assets/images/mobile.png";

const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  description,
  togglePosition = "left",
  connectorPosition,
  onToggle,
}) => {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled(!isToggled);
    onToggle?.(!isToggled);
  };

  return (
    <div className="relative">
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
          <button
            onClick={handleToggle}
            className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${
              isToggled ? "bg-primary" : "bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                isToggled ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

const MobileInfoCardSmall: React.FC<{ icon: React.ReactNode; title: string }> = ({
  icon,
  title,
}) => {
  return (
    <div className="flex items-center gap-3 bg-mobile-dark-bg rounded-xl px-4 py-3">
      <div className="bg-white rounded-lg w-8 h-8 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <span className="text-white font-medium text-sm">{title}</span>
    </div>
  );
};

const MobileContent = () => {
  return (
    <>
  
      <div className="hidden lg:block relative py-8 md:py-12 px-4">
        <div className="flex justify-center items-center">
          <div className="relative bg-mobile-dark-bg rounded-[24px] w-[490px] h-[600px] overflow-hidden flex items-center justify-center">
            <img
              src={mobile}
              alt="Mobile app preview"
              className="h-[90%] w-auto object-contain"
            />
          </div>

          <div className="absolute left-[12%] 2xl:left-[25%] top-24">
            <InfoCard
              icon={<BusIcon />}
              title="Select a Bus"
              description="Toggle this to show you how to select a bus"
              togglePosition="left"
              connectorPosition="right"
            />
          </div>
          <div className="absolute left-[12%] 2xl:left-[25%] bottom-40">
            <InfoCard
              icon={<SeatIcon />}
              title="Book a Seat"
              description="Toggle this to show you how to select a seat"
              togglePosition="left"
              connectorPosition="right"
            />
          </div>

          <div className="absolute right-[12%] 2xl:right-[25%] top-1/2 -translate-y-1/2">
            <InfoCard
              icon={<PaymentIcon />}
              title="Make Payment"
              description="Toggle this to show you how to make payment"
              togglePosition="right"
              connectorPosition="left"
            />
          </div>
        </div>
      </div>

      {/* Mobile/Tablet screen */}
      <div className="lg:hidden flex flex-col gap-7 items-center px-4 py-6">

        <div className="flex flex-wrap justify-center gap-3">
          <MobileInfoCardSmall icon={<BusIcon />} title="Select a Bus" />
          <MobileInfoCardSmall icon={<SeatIcon />} title="Book a Seat" />
          <MobileInfoCardSmall icon={<PaymentIcon />} title="Make Payment" />
        </div>

        
        <div className="relative bg-mobile-dark-bg rounded-[24px] w-[280px] sm:w-[320px] h-[400px] sm:h-[480px] overflow-hidden flex items-center justify-center mb-6">
          <img
            src={mobile}
            alt="Mobile app preview"
            className="h-[90%] w-auto object-contain"
          />
        </div>
      </div>
    </>
  );
};

export default MobileContent;
