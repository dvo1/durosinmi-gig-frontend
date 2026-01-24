import { useRef, useState, useEffect } from "react";
import PaymentCard from "../cards/payment-card";
import { paymentCardsData } from "../../../data";

const NewPaymentReceived = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalDots = 2;

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const scrollProgress = scrollLeft / maxScroll;
      const newIndex = Math.round(scrollProgress * (totalDots - 1));
      setActiveIndex(Math.min(newIndex, totalDots - 1));
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const { scrollWidth, clientWidth } = scrollContainerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const targetScroll = (index / (totalDots - 1)) * maxScroll;
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 h-full flex flex-col justify-end">
      <h3 className="text-sm font-medium text-text-dark mb-4">New Payment Received</h3>

      <div
        ref={scrollContainerRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {paymentCardsData.map((card) => (
          <PaymentCard
            key={card.id}
            companyName={card.companyName}
            amount={card.amount}
            time={card.time}
          />
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-2">
        {Array.from({ length: totalDots }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-300 cursor-pointer ${
              index === activeIndex ? "bg-text-dark" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default NewPaymentReceived;
