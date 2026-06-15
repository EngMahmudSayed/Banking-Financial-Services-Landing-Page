import discount from "../assets/Discount.svg";
import arrow from "../assets/arrow-up.svg";

import robot from "../assets/robot.png";

const Hero = () => {
  return (
    <section
      id="home"
      className=" w-full flex flex-col items-center hero-gradient overflow-hidden pt-28 px-6 sm:px-16"
    >
      {/* Background Blur Effects */}
      <div className="blur-circle w-125 h-125 bg-cyan-500/10 top-0 right-0 animate-float blur-3xl" />
      <div className="blur-circle w-100 h-100 bg-blue-700/10 bottom-0 -left-37.5 animate-float blur-3xl" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-6">
        {/* Left Content */}
        <div className="flex flex-col max-w-xl animate-slide-in-left">
          {/* Badge */}
          <div
            className="flex items-center gap-2 mb-4 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <img
              src={discount}
              alt="discount"
              className="w-8 h-8 object-contain"
            />
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
              20% discount for <span className="gradient-text">1 month</span>{" "}
              account
            </p>
          </div>

          <div
            className="flex flex-row justify-between items-center w-full animate-slide-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <h1 className="text-center md:text-left flex-1 font-poppins font-semibold xs:text-[72px] text-[52px] text-white xs:leading-[100.8px] leading-18.75">
              The Next{" "}
              <span className="gradient-text">
                Generation <br className="md:hidden" />
              </span>
              <br className="sm:block hidden " />
              Payment Method.
            </h1>
            <div className="hidden sm:flex   items-center justify-center w-35 h-35 bg-linear-to-b from-cyan-400 to-blue-500 p-0.5  rounded-full">
              <div className=" w-full h-full bg-[#00040f] rounded-full flex justify-center items-center flex-col ">
                <p className="font-poppins font-medium text=[18px] leading-[23.4px] flex">
                  <span className="gradient-text">Get</span>
                  <img
                    src={arrow}
                    alt="arrow image"
                    className="w-5.75 h-5.75"
                  />
                </p>
                <p className="font-poppins font-medium text=[18px] leading-[23.4px] ">
                  <span className="gradient-text">Stared</span>
                </p>
              </div>
            </div>
          </div>

          <p
            className="text-center md:text-left text-gray-400 text-base leading-relaxed mb-10 max-w-md animate-slide-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Our team of experts uses a methodology to identify the credit cards
            most likely to fit your needs. We examine annual percentage rates,
            annual fees, and more.
          </p>
        </div>

        {/* Right — Card 3D Illustration */}
        <div className="flex flex-1 items-center justify-center  relative cursor-pointer animate-slide-in-right">
          {/* Main card */}
          <img
            src={robot}
            alt="image"
            className="w-full h-full relative z-5 object-contain"
          />
          {/* Floating orbs */}
          <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-cyan-400/20 blur-xl animate-pulse" />
          <div className="absolute -bottom-4 left-4 w-10 h-10 rounded-full bg-blue-500/30 blur-lg animate-pulse delay-300" />
        </div>
      </div>

      <div className="sm:hidden flex   items-center justify-center w-35 h-35 bg-linear-to-b from-cyan-400 to-blue-500 p-0.5  rounded-full">
        <div className=" w-full h-full bg-[#00040f] rounded-full flex justify-center items-center flex-col ">
          <p className="font-poppins font-medium text=[18px] leading-[23.4px] flex">
            <span className="gradient-text">Get</span>
            <img src={arrow} alt="arrow image" className="w-5.75 h-5.75" />
          </p>
          <p className="font-poppins font-medium text=[18px] leading-[23.4px] ">
            <span className="gradient-text">Stared</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
