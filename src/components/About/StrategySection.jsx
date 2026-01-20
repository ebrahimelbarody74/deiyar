import React from "react";
import icon from "../../assets/businessman.png";
import Title from "../title/Title";

const StrategySection = ({ strategies }) => {
  return (
    <section className="bg-white py-16 px-4 text-center">
      <Title title={" تعرف على استراتيجيتنا"} />

      <div className="flex flex-wrap justify-center gap-10 text-right font-[Cairo] font-medium text-[20px] leading-[100%] tracking-[0%] md:container mx-auto">
        {strategies?.map((strategy) => (
          <div
            key={strategy.id}
            className="p-4 rounded-lg shadow-md w-full sm:w-[48%] lg:w-[30%] border"
          >
            <div className="flex flex-col gap-5 items-center mb-3">
              <div className="bg-[#3e8fb3] flex justify-center items-center rounded-full p-4">
                <img src={icon} alt="" />
              </div>
              <h3 className="text-xl font-bold text-[#2D2C2C]">
                {strategy.title}
              </h3>
            </div>
            <p className="text-lg text-[#717375]">{strategy.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StrategySection;
