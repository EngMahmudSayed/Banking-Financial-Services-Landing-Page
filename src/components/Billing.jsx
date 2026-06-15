import bill from "../assets/bill.png";

const Billing = () => {
  return (
    <section
      id="products"
      className="relative w-full px-6 sm:px-16 overflow-hidden my-10 lg:my-0"
    >
      <div className="blur-circle w-125 h-125 bg-cyan-500/8 top-0 -right-37.5" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left — Phone Mockup */}
        <div className="relative animate-slide-in-left hover-scale">
          <img src={bill} alt="image for bill" className="w-full h-full" />

          {/* gradient start */}
          <div className="absolute z-3 -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient" />
          <div className="absolute z-0 w-[50%] h-[50%] -left-1/2 bottom-0 rounded-full pink__gradient" />
          {/* gradient end */}
        </div>

        {/* Right text */}
        <div className="flex flex-col items-center max-w-lg animate-slide-in-right">
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-white mb-6 text-center lg:text-left">
            Easily control your{" "}
            <span className="gradient-text">billing &amp;</span> invoicing.
          </h2>
          <p className="font-poppins font-normal text-dimWhite text-[18px] leading-[30.8px] mb-10 max-w-117.5 text-center lg:text-left">
            Elit enim sed massa etiam. Mauris eu adipiscing ultrices ametodio
            aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea
            placerat.
          </p>

          <div className="flex items-center gap-4">
            {/* App Store button */}
            <button className="flex items-center gap-3 card-gradient rounded-xl px-5 py-3 hover:border-cyan-400/40 transition-all">
              <svg
                className="w-7 h-7 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <p className="text-gray-400 text-[10px]">Download on the</p>
                <p className="text-white text-sm font-semibold">App Store</p>
              </div>
            </button>

            {/* Google Play button */}
            <button className="flex items-center gap-3 card-gradient rounded-xl px-5 py-3 hover:border-cyan-400/40 transition-all">
              <svg
                className="w-7 h-7 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3.18 23.76A1.99 1.99 0 0 1 2 22V2a2 2 0 0 1 1.18-1.76l11.65 11.76-11.65 11.76zM20.18 13.62l-2.64 1.52L14.56 12l2.98-2.98 2.64 1.52A2 2 0 0 1 20.18 13.62zM4.34 1.13L14.56 12 4.34 22.87 4 22.62V1.38L4.34 1.13z" />
              </svg>
              <div className="text-left">
                <p className="text-gray-400 text-[10px]">Get it on</p>
                <p className="text-white text-sm font-semibold">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Billing;
