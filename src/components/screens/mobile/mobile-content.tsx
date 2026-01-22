import React from "react";

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  togglePosition?: "left" | "right";
}

const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  description,
  togglePosition = "left",
}) => {
  return (
    <div className="bg-text-dark rounded-2xl p-4 w-[160px] md:w-[180px]">
      <div className="bg-white rounded-lg w-10 h-10 flex items-center justify-center mb-3">
        {icon}
      </div>
      <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
      <p className="text-gray-400 text-xs mb-3">{description}</p>
      <div
        className={`flex items-center ${togglePosition === "right" ? "justify-end" : "justify-start"}`}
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
      {/* Left side cards */}
      <div className="hidden md:flex flex-col gap-6 absolute left-[5%] lg:left-[10%] xl:left-[15%]">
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
      </div>

      {/* Phone Frame */}
      <div className="relative">
        {/* Phone outer frame */}
        <div className="bg-text-dark rounded-[40px] md:rounded-[50px] p-2 md:p-3 shadow-2xl">
          {/* Phone inner bezel */}
          <div className="bg-text-dark rounded-[32px] md:rounded-[42px] p-1">
            {/* Phone screen */}
            <div className="bg-white rounded-[28px] md:rounded-[38px] w-[220px] md:w-[280px] h-[440px] md:h-[560px] overflow-hidden relative">
              {/* Status bar */}
              <div className="flex justify-center items-center pt-2">
                <span className="text-xs text-text-dark font-medium">08:00</span>
              </div>

              {/* Screen content placeholder */}
              <div className="p-4 h-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-400">&lt;</span>
                  <span className="text-sm font-medium text-text-dark">Book a Seat</span>
                </div>

                {/* Form placeholder */}
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Where are you travelling to?</p>
                    <p className="text-sm text-primary">Imo =&gt; Owerri</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Where are you travelling from?</p>
                    <p className="text-sm text-primary">Lagos =&gt; Jibowu</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Type of Trip</p>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-1">
                        <span className="w-3 h-3 rounded-full border-4 border-primary"></span>
                        <span className="text-xs">One Way</span>
                      </label>
                      <label className="flex items-center gap-1">
                        <span className="w-3 h-3 rounded-full border border-gray-300"></span>
                        <span className="text-xs text-gray-400">Round Trip</span>
                      </label>
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">When are you travelling?</p>
                    <p className="text-sm text-text-dark">20th February, 2022</p>
                  </div>
                </div>

                {/* Continue button */}
                <button className="w-full bg-primary text-white py-3 rounded-lg mt-6 text-sm font-medium">
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Phone chin/stand */}
        <div className="flex justify-center">
          <div className="w-16 md:w-20 h-16 md:h-20 bg-text-dark rounded-b-3xl" />
        </div>
        <div className="flex justify-center -mt-1">
          <div className="w-24 md:w-32 h-2 bg-text-dark rounded-b-lg" />
        </div>
      </div>

      {/* Right side card */}
      <div className="hidden md:block absolute right-[5%] lg:right-[10%] xl:right-[15%]">
        <InfoCard
          icon={<PaymentIcon />}
          title="Make Payment"
          description="Toggle this to show you how to make payment"
          togglePosition="right"
        />
      </div>

      {/* Mobile view - cards below */}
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