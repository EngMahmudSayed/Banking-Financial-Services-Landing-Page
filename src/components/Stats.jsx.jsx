const Stats = () => {
  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto mt-20 flex flex-col px-6 sm:px-16  sm:flex-row  items-center justify-between gap-6 border-t border-white/10 pt-10">
      {[
        { value: "3800+", label: "User Active" },
        { value: "230+", label: "Trusted by Company" },
        { value: "$230M+", label: "Transaction" },
      ].map((stat, i) => (
        <div
          key={i}
          className="flex justify-start items-center animate-slide-in-up"
          style={{ animationDelay: `${0.2 + i * 0.15}s` }}
        >
          <h3 className="font-poppins font-semibold xs:text-[40.89px] text-[30.89px] xs:leading-[53.16px] leading-[43.16px] text-white">
            {stat.value}
          </h3>
          <p className="font-poppins font-normal xs:text-[20.45px] text-[15.45px] xs:leading-[26.58px] leading-[21.58px] gradient-text   uppercase ml-3">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};
export default Stats;
