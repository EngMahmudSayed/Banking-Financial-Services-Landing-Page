const CTA = () => {
  return (
    <section className="relative w-full px-6 sm:px-16 py-16">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className="flex flex-col lg:flex-row items-center justify-between gap-8 rounded-3xl p-10 sm:p-16 overflow-hidden animate-slide-in-up"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,246,255,0.12) 0%, rgba(0,102,255,0.08) 100%)",
            border: "1px solid rgba(0,246,255,0.15)",
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
            <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-blue-600/10 blur-3xl" />
          </div>

          <div className="relative z-10 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Let's try our service now!
            </h2>
            <p className="text-gray-400 text-base max-w-md">
              Everything you need to accept card payments and grow your business
              anywhere on the planet.
            </p>
          </div>

          <button className="relative z-10 btn-primary whitespace-nowrap shrink-0">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
