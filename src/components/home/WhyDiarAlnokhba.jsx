import React from "react";
import icon from "../../assets/businessman.png";
import TitleButton from "../TitleButton/TitleButton";
import Title from "../title/Title";
const WhyDiarAlnokhba = ({ features }) => {
  return (
    <section className="bg-white py-16 px-4 text-center">
      {/* <h2 className="text-3xl font-bold mb-12 text-gray-800" data-aos="fade-up">
        لماذا ديار النخبة؟
      </h2> */}
      <Title title="لماذا ديار النخبة؟" />

      <div className="flex flex-wrap justify-center gap-10 text-right font-[Cairo] font-medium text-[20px] leading-[100%] tracking-[0%] md:container mx-auto">
        {features?.map((feature, index) => (
          <div
            key={index}
            className="p-4 rounded-xl border-2 w-full sm:w-[48%] lg:w-[30%]"
          >
            <div className="flex gap-5 items-center mb-3">
              <div className="bg-[#3e8fb3] flex justify-center items-center rounded-full p-2">
                <img src={icon} alt="" />
              </div>
              <h3 className="text-xl font-bold text-[#2D2C2C]">
                {feature.name}
              </h3>
            </div>
            <ul className="space-y-2 list-disc pr-5 mr-5">
              {feature?.description.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  style={{ color: "#717375", fontSize: "16px" }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyDiarAlnokhba;
