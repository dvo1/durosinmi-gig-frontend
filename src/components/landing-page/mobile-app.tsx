import React, { useState } from "react";

import { MobileEnumTab, type EnumTab } from "../../enums";
import MobileContent from "../screens/mobile/mobile-content";



const MobileApp = () => {

  const [activeTab, setActiveTab] = useState<EnumTab>(MobileEnumTab.BOOKINGS);

  return (
    <section className="bg-light-rose-bg py-16 pb-40">
      <div className="max-w-[660px] mx-auto px-4">
        <p className="font-secondary text-center font-bold text-2xl md:text-[40px] text-text-dark mb-10 md:mb-14">
          Get new experience of our new customer Mobile App
        </p>
      </div>

      <div className="flex justify-center">
        <div className="w-[280px]">
          <div className="flex">
            <button
              onClick={() => setActiveTab(MobileEnumTab.BOOKINGS)}
              className={`w-1/2 cursor-pointer text-center text-base font-medium transition-colors ${
                activeTab === MobileEnumTab.BOOKINGS ? "text-text-dark" : "text-gray-500"
              }`}
            >
              Bookings
            </button>

            <button
              onClick={() => setActiveTab(MobileEnumTab.HIRE)}
              className={`w-1/2 cursor-pointer text-center text-base font-medium transition-colors ${
                activeTab === MobileEnumTab.HIRE
                  ? "text-text-dark"
                  : "text-gray-500"
              }`}
            >
              Hire Service
            </button>
          </div>
          <div className="relative mt-2">
            <div className="h-[1px] bg-primary w-full" />
            <span
              className={`absolute left-0 top-[-1.5px] h-[4px] bg-primary transition-all duration-300 ${
                activeTab === "bookings"
                  ? "translate-x-0 w-1/2"
                  : "translate-x-full w-1/2"
              }`}
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        {activeTab === MobileEnumTab.BOOKINGS && <div>
            <MobileContent />
            </div>}
        {activeTab === MobileEnumTab.HIRE && (
          <div>
             <MobileContent />
            </div>
        )}
      </div>
    </section>
  );
};

export default MobileApp;
