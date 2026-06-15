import { feedback } from "../constant";
import quote from "../assets/quotes.svg";

import airbnb from "../assets/airbnb.png";
import dropbox from "../assets/dropbox.png";
import coinbase from "../assets/coinbase.png";
import binance from "../assets/binance.png";

const imags = [
  { id: 1, src: airbnb },
  { id: 2, src: dropbox },
  { id: 3, src: coinbase },
  { id: 4, src: binance },
];

const TestimonialCard = ({ content, name, title, img }) => (
  <div className="card-gradient card-gradient-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 min-h-55">
    <div>
      <img src={quote} alt="" className="my-5" />
      <p className="text-gray-300 text-sm leading-relaxed">{content}</p>
    </div>
    <div className="flex items-center gap-3 mt-6">
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
        <img src={img} alt="" />
      </div>
      <div>
        <p className="text-white font-semibold text-sm">{name}</p>
        <p className="text-gray-500 text-xs">{title}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="relative w-full mt-10  px-6 sm:px-16 overflow-hidden">
      <div className="blur-circle w-125 h-125 bg-cyan-500/8 top-0 -right-25" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-12">
          <h2 className="text-center lg:text-left w-full sm:flex-1 text-4xl sm:text-5xl font-bold text-white max-w-117.5 mx-auto">
            What people are <br className="hidden sm:block" />
            <span className="gradient-text">saying</span> about us
          </h2>
          <p className="text-center lg:text-left w-full text-gray-400 text-base leading-relaxed mb-10 max-w-sm mx-auto">
            Everything you need to accept card payments and grow your business
            anywhere on the planet.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {feedback.map((fb, index) => (
            <div
              key={fb.id}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              className="animate-slide-in-up"
            >
              <TestimonialCard {...fb} />
            </div>
          ))}
        </div>

        {/* Partner logos */}
        <div className="flex flex-wrap w-full items-center justify-between">
          {imags.map((client, index) => (
            <div
              key={client.id}
              className={`sm:min-w-48 min-w-30 m-5 cursor-pointer opacity-50 hover:opacity-100 transition-opacity hover-scale animate-fade-in`}
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <img
                src={client.src}
                alt="client_logo"
                className="sm:w-48 w-25 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
