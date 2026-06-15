import card from "../assets/card.png";
const CardDeal = () => {
  return (
    <section className="relative w-full  px-6 sm:px-16 my-10 md:my-0 overflow-hidden">
      <div className="blur-circle w-100 h-100 bg-blue-700/8 bottom-0 -left-25" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left text */}
        <div className="flex flex-col max-w-142.5 grow items-center md:items-start text-center md:text-left animate-slide-in-left">
          <h2 className="text-4xl sm:text-5xl  font-bold leading-tight text-white mb-6 ">
            Find a better <span className="gradient-text">card deal</span> in
            few easy steps.
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-125">
            Arcu tortor, purus in lorem interdum, dictum aliquet felis. Facilisi
            odio tempor risus, varius amet eget posuere parturient. Morbi
            imperdiet amet leo donec quis lorem morbi vitae.
          </p>
          <button className="btn-primary w-fit text-sm">Get Started</button>
        </div>

        {/* Right — Chart Mockup */}

        <img
          src={card}
          alt="Card image"
          className="w-full h-full max-w-142.5 animate-slide-in-right"
        />
      </div>
    </section>
  );
};

export default CardDeal;
