import React, { useState } from "react";
import connector from "../../../assets/images/connector.png";
import connector2 from "../../../assets/images/connector2.png";
import { PaymentIcon, SeatIcon, BusIcon } from "../../svg/mobile-icons";
import type { InfoCardProps } from "../../../models/mobile-app";
import mobile from "../../../assets/images/mobile.png";
import mobile2 from "../../../assets/images/mobile2.png";
import man from "../../../assets/images/man.png";
import board from "../../../assets/images/board.png";
import BoardSteps from "./board-steps";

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
          className={`flex ${
            togglePosition === "right" ? "justify-end" : "justify-start"
          }`}
        >
          <button
            onClick={handleToggle}
            className={`w-10 h-5 rounded-full relative transition-colors ${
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

const MobileInfoCardSmall: React.FC<{
  icon: React.ReactNode;
  title: string;
}> = ({ icon, title }) => {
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
   
      <div className="hidden lg:block relative py-12 px-4">
        <div className="flex flex-col items-center">

          <div className="relative flex justify-center w-full mb-64">

            <div className="relative z-10">
              <div className="bg-mobile-dark-bg rounded-[24px] w-[490px] h-[600px] flex items-center justify-center">
                <img
                  src={mobile}
                  alt="Mobile app preview"
                  className="h-[90%] object-contain"
                />
              </div>

              {/* Connector */}
              <div className="absolute  left-1/2 -translate-x-1/2 top-full flex flex-col items-center">
                <img src={connector2} alt="" className="w-6" />
                <div className="w-4 h-60 bg-mobile-dark-bg -mt-px" />
              </div>
            </div>

            <div className="absolute left-[12%]  2xl:left-[25%] top-16 z-50">
              <InfoCard
                icon={<BusIcon />}
                title="Select a Bus"
                description="Toggle this to show you how to select a bus"
                connectorPosition="right"
              />
            </div>

            <div className="absolute left-[12%]  2xl:left-[25%] bottom-20 z-50">
              <InfoCard
                icon={<SeatIcon />}
                title="Book a Seat"
                description="Toggle this to show you how to select a seat"
                connectorPosition="right"
              />
            </div>

            <div className="absolute right-[12%] 2xl:right-[25%] z-50 top-1/2 -translate-y-1/2">
              <InfoCard
                icon={<PaymentIcon />}
                title="Make Payment"
                description="Toggle this to show you how to make payment"
                togglePosition="right"
                connectorPosition="left"
              />
            </div>
          </div>

       
          <div className="relative w-full flex justify-center">
            {/* second board */}
            <img
              src={board}
              alt="Board preview"
              className="relative z-10 w-[1000px] rounded-[24px]"
            />

            <img
              src={mobile2}
              alt="Mobile overlay"
              className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[85%]"
            />

            <img
              src={man}
              alt="User avatar"
              className="absolute z-30 -top-20 left-1/2 -translate-x-1/2 w-[100px]"
            />

            <div className="absolute z-20 left-40  lg:left-55 2xl:left-125 bottom-90">
              <span className="inline-block bg-gray-700 text-white text-xs font-medium px-4 py-2 rounded-lg mb-4">
                For our mobile customers
              </span>
              <h3 className="font-secondary font-bold text-2xl text-white">
                Revolutionizing <br /> Aviation in Nigeria
              </h3>
            </div>

            <div className="absolute z-20 right-50 lg:right-55 2xl:right-130 top-1/2 -translate-y-1/2">
              <BoardSteps />
            </div>
          </div>
        </div>
      </div>

      {/* this is for MOBILE / TABLET responsiveness */}
      <div className="lg:hidden flex flex-col gap-7 items-center px-4 py-6">
        <div className="flex flex-wrap justify-center gap-3">
          <MobileInfoCardSmall icon={<BusIcon />} title="Select a Bus" />
          <MobileInfoCardSmall icon={<SeatIcon />} title="Book a Seat" />
          <MobileInfoCardSmall icon={<PaymentIcon />} title="Make Payment" />
        </div>

        <div className="relative bg-mobile-dark-bg rounded-[24px] w-[280px] sm:w-[320px] h-[400px] sm:h-[480px] flex items-center justify-center">
          <img
            src={mobile}
            alt="Mobile app preview"
            className="h-[90%] object-contain"
          />
        </div>

        {/* Second Board Section - Mobile/Tablet */}
        <div className="w-full max-w-md mt-8">

          <div className="flex flex-col items-center mb-6">
            <img
              src={man}
              alt="User avatar"
              className="w-16 sm:w-20 mb-4"
            />
            <span className="inline-block bg-gray-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg mb-2">
              For our mobile customers
            </span>
            <h3 className="font-secondary font-bold text-xl sm:text-2xl text-mobile-dark-bg text-center">
              Revolutionizing Aviation in Nigeria
            </h3>
          </div>

          <div className="flex justify-center">
            <div className="bg-mobile-dark-bg rounded-3xl py-8 px-10 flex items-center justify-center">
              <img
                src={mobile2}
                alt="Mobile app preview"
                className="h-80 sm:h-96"
              />
            </div>
          </div>


          {/* <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Book a flight", "Search", "Select", "Pay"].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-2 bg-mobile-dark-bg/80 backdrop-blur-sm px-3 py-2 rounded-full"
              >
                <span className="w-5 h-5 bg-primary/20 text-primary text-xs font-bold rounded-full flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-white text-xs sm:text-sm">{step}</span>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </>
  );
};

export default MobileContent;
