import React, { useState } from "react";
import TitleButton from "../TitleButton/TitleButton";

const ServicesSection = ({ services }) => {
  const [openBoxes, setOpenBoxes] = useState({});

  const toggleBox = (index) => {
    setOpenBoxes((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="bg-white py-16 px-4 md:px-20 text-center">
      <TitleButton title="تعرّف على خدماتنا" />

      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        {/* نعرض الصفوف */}
        {Array.from({ length: 2 }).map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services
              ?.slice(rowIndex * 2, rowIndex * 2 + 2)
              .map((service, index) => (
                <div
                  key={index}
                  className="border rounded shadow overflow-hidden"
                >
                  <div
                    onClick={() => toggleBox(rowIndex * 2 + index)}
                    className="cursor-pointer p-4 bg-blue-50 border-b font-bold text-right"
                  >
                    {service.title}
                  </div>
                  <div
                    className={`content overflow-hidden transition-all duration-500 ease-in-out text-right space-y-2 ${
                      openBoxes[rowIndex * 2 + index]
                        ? "max-h-screen p-4"
                        : "max-h-0 p-0"
                    }`}
                  >
                    {" "}
                    <div
                      dangerouslySetInnerHTML={{
                        __html: service?.description,
                      }}
                    />
                    {/* {service.content.map((item, idx) => (
                      <p
                        key={idx}
                        className={item.startsWith("-") ? "pl-4" : ""}
                      >
                        {item}
                      </p>
                    ))} */}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
