import React, { useEffect, useRef } from "react";
import {NextDestinationImages } from "../../data";


const NextDestination: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Mobile only
    if (window.innerWidth >= 768) return;

    let animationId: number;
    let isPaused = false;
    const scrollSpeed = 0.4;

    const autoScroll = () => {
      if (!isPaused) {
        container.scrollLeft += scrollSpeed;
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);

    const handleTouchStart = (): void => {
      isPaused = true;
    };

    const handleTouchEnd = (): void => {
      isPaused = false;
    };

    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <section className="pt-16 md:pt-20 overflow-hidden bg-light-rose-bg">

      <div className="max-w-[660px] mx-auto px-4">
        <p className="font-secondary text-center font-bold text-2xl md:text-[40px] text-text-dark mb-10 md:mb-14">
          Worry less about getting to your next destination
        </p>
      </div>

      <div
        ref={scrollRef}
        className="w-screen overflow-x-auto scroll-smooth min-[1800px]:overflow-x-visible"
      >
        <div className="flex gap-4 md:gap-6 items-end pt-6 md:pt-8 pl-0 pr-4 md:pr-6 min-[1800px]:gap-8 min-[1800px]:justify-center min-[1800px]:pl-0 min-[1800px]:pr-0">
          {NextDestinationImages.map((image) => (
            <img
              key={image.id}
              src={image.src}
              alt={image.alt}
              className={image.className}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NextDestination;
