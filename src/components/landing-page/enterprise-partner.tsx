import { Button } from "../ui/Button";
import enterpriseImg from "../../assets/images/enterprise.png";

const EnterprisePartner = () => {
  return (
    <section className="bg-[#F5F7FA] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
  
          <div className="flex-1 max-w-xl">
            <span className=" font-secondary inline-block bg-mobile-dark-bg text-white text-sm font-medium px-7 py-3 rounded-xl mb-6">
              Introducing
            </span>
            <h2 className="font-secondary font-bold text-3xl md:text-4xl text-text-dark mb-6">
              Become an Enterprise Partner
            </h2>
            <p className="text-gray-600 text-sm leading-5 mb-8">
              Lorem ipsum dolor sit amet consectetur. Laoreet aenean feugiat tortor
              cursus urna malesuada. Morbi aliquam montes vel vulputate ipsum vulputate
              Et eurt at arci aliquam tellus nihi neque socis feugiat. Vulupat non facilisis
              cum diam sit morbi. Duis ornare amet risus enim nulla phasellus. Elementum
              risus diam fringilla lectus. Eget risus eget risus netus consectetur auctror.
            </p>
            <Button variant="primary" size="lg" className="rounded-full px-8">
              JOIN US TODAY
            </Button>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end">
            <img
              src={enterpriseImg}
              alt="Enterprise partner"
              className="w-full max-w-[500px] h-auto object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterprisePartner;
