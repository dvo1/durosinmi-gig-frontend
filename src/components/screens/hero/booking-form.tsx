import { useState } from "react";
import { Button } from "../../ui/Button";
import {
  BusIcon,
  ArrowRightIcon,
  ChevronDownSmall,
} from "../../svg/hero-icons";
import { TabEnum, DropdownEnum, type Tab, type Dropdown } from "../../../enums";
import { terminals } from "../../../data";

const BookingForm = () => {
  const [activeTab, setActiveTab] = useState<Tab>(TabEnum.HIRE);
  const [tripType] = useState("one-way");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(1);
  const [departureTerminal, setDepartureTerminal] = useState(terminals[0]);
  const [arrivalTerminal, setArrivalTerminal] = useState(terminals[1]);
  const [departureDate, setDepartureDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toISOString().split("T")[0];
  });

  const [openDropdown, setOpenDropdown] = useState<Dropdown | null>(null);

  const toggleDropdown = (dropdown: Dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    });
  };

  const handleSearch = () => {
    console.log({
      activeTab,
      tripType,
      adults,
      children,
      departureTerminal,
      arrivalTerminal,
      departureDate,
    });
  };

  return (
    <>
      <div className="w-full max-w-4xl mx-auto ">
        <div className="flex items-start ">
          <button
            onClick={() => setActiveTab(TabEnum.BOOK)}
            className={` py-4 px-6 text-base font-medium transition-colors cursor-pointer  rounded-tl-xl ${
              activeTab === TabEnum.BOOK
                ? "bg-white text-text-dark"
                : "bg-gray-100 text-text-muted hover:bg-gray-50"
            }`}
          >
            Book a Seat
          </button>
          <button
            onClick={() => setActiveTab(TabEnum.HIRE)}
            className={`py-4 px-6 text-base font-medium transition-colors cursor-pointer  rounded-tr-xl flex items-center justify-center gap-2 ${
              activeTab === TabEnum.HIRE
                ? "bg-text-dark text-white"
                : "bg-gray-100 text-text-muted hover:bg-gray-200"
            }`}
          >
            <BusIcon />
            Hire a Bus
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl rounded-tl-none shadow-xl w-full max-w-4xl relative mb-8">
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <span className="text-sm font-medium text-text-dark">One Way</span>

            <div className="relative">
              <button
                onClick={() => toggleDropdown(DropdownEnum.ADULTS)}
                className="flex items-center gap-2 text-sm text-text-dark cursor-pointer"
              >
                {adults} {adults === 1 ? "Adult" : "Adults"}
                <ChevronDownSmall />
              </button>
              {openDropdown === DropdownEnum.ADULTS && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[100px]">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setAdults(num);
                        setOpenDropdown(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => toggleDropdown(DropdownEnum.CHILDREN)}
                className="flex items-center gap-2 text-sm text-text-dark cursor-pointer"
              >
                {children} {children === 1 ? "Child" : "Children"}
                <ChevronDownSmall />
              </button>
              {openDropdown === DropdownEnum.CHILDREN && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[100px]">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setChildren(num);
                        setOpenDropdown(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <div
                onClick={() => toggleDropdown(DropdownEnum.DEPARTURE)}
                className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <p className="text-xs text-text-muted mb-1">
                  Departing Terminal
                </p>
                <p className="text-base font-semibold text-text-dark">
                  {departureTerminal.name}, {departureTerminal.city}
                </p>
              </div>
              {openDropdown === DropdownEnum.DEPARTURE && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto">
                  {terminals
                    .filter((t) => t.id !== arrivalTerminal.id)
                    .map((terminal) => (
                      <button
                        key={terminal.id}
                        onClick={() => {
                          setDepartureTerminal(terminal);
                          setOpenDropdown(null);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 cursor-pointer"
                      >
                        <p className="text-sm font-medium text-text-dark">
                          {terminal.name}, {terminal.city}
                        </p>
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div className="relative">
              <div
                onClick={() => toggleDropdown(DropdownEnum.ARRIVAL)}
                className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <p className="text-xs text-text-muted mb-1">
                  Arriving Terminal
                </p>
                <p className="text-base font-semibold text-text-dark">
                  {arrivalTerminal.name}, {arrivalTerminal.city}
                </p>
              </div>
              {openDropdown === DropdownEnum.ARRIVAL && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-48 overflow-y-auto">
                  {terminals
                    .filter((t) => t.id !== departureTerminal.id)
                    .map((terminal) => (
                      <button
                        key={terminal.id}
                        onClick={() => {
                          setArrivalTerminal(terminal);
                          setOpenDropdown(null);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 cursor-pointer"
                      >
                        <p className="text-sm font-medium text-text-dark">
                          {terminal.name}, {terminal.city}
                        </p>
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-text-muted mb-1">Departure Date</p>
              <div className="relative">
                <p className="text-base font-semibold text-text-dark">
                  {formatDate(departureDate)}
                </p>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="absolute -bottom-6 right-6">
              <Button
                variant="primary"
                size="lg"
                onClick={handleSearch}
                className="flex items-center gap-3 px-8 shadow-lg"
              >
                Search
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingForm;
