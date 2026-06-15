import { features } from "../constant";
import send from "../assets/Send.svg";
import Shield from "../assets/Shield.svg";
import Star from "../assets/Star.svg";

const featureIcons = [send, Shield, Star];

const Business = () => {
  return (
    <section
      id="about"
      className=" relative w-full px-6 sm:px-16 overflow-hidden py-10"
    >
      {/* Background glow */}
      <div className="blur-circle w-100 h-100 bg-blue-700/8 top-0 left-0" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left text */}
        <div className="flex flex-1 flex-col max-w-lg animate-slide-in-left">
          <h4 className="font-poppins font-semibold xs:text-[48px] text-[40px] text-white xs:leading-[76.8px] leading-[66.8px] w-full">
            You do the business,
            <br className="sm:block hidden" /> we’ll handle the money.
          </h4>
          <p className="font-poppins font-normal text-dimWhite text-[18px] leading-[30.8px] max-w-117.5 mt-5">
            With the right credit card, you can improve your financial life by
            building credit, earning rewards and saving money. But with hundreds
            of credit cards on the market.
          </p>
          <button className="btn-primary w-fit text-sm mt-5">
            Get Started
          </button>
        </div>

        {/* Right features */}
        <div className="flex flex-col gap-6 w-full max-w-md">
          {features.map((feature, i) => (
            <div
              key={feature.id}
              className="flex items-start gap-5 card-gradient card-gradient-hover rounded-[20px] p-6 cursor-pointer transition-all duration-300 animate-slide-in-right"
              style={{ animationDelay: `${0.1 + i * 0.15}s` }}
            >
              <div className="w-16 h-16 rounded-full  bg-linear-to-br from-cyan-400/20 to-blue-600/20  flex items-center justify-center text-xl shrink-0">
                <img
                  src={featureIcons[i]}
                  alt=""
                  className="w-[50%] h-[50%] "
                />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg mb-1">
                  {feature.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Business;
