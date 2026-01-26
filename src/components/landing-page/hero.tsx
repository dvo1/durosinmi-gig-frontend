import heroBg from "../../assets/images/bg.png";
import BookingForm from "../screens/hero/booking-form";

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-20 md:pt-32 flex flex-col items-center">
        <h1 className="font-secondary text-[40px]  lg:text-[70px] font-bold leading-tight lg:leading-[90px] text-text-dark text-center max-w-[660px] mb-12">
          Revolutionizing Mobility in Africa
        </h1>

        <BookingForm />
      </div>
    </section>
  );
};

export default Hero;
