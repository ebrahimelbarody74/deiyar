import React, { useState } from "react";
import TitleButton from "../TitleButton/TitleButton";

const PackagesSection2 = ({ our_departments }) => {
  const [openBoxes, setOpenBoxes] = useState({});

  const toggleBox = (index) => {
    setOpenBoxes((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="bg-white py-16 px-4 md:px-20 text-center">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        تعرف على إداراتنا{" "}
      </h2>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* نعرض 3 بوكس في صف واحد */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {our_departments?.map((service, index) => (
            <div key={index} className="border rounded shadow overflow-hidden">
              <div
                onClick={() => toggleBox(index)}
                className="cursor-pointer p-4 bg-[#E8E8E8] text-[#317AC2] border-b font-bold text-xl text-center"
              >
                {service.title}
              </div>
              <div
                className={`content overflow-hidden transition-all duration-500 ease-in-out text-right space-y-2  ${
                  openBoxes[index] ? "max-h-screen p-4" : "max-h-0 p-0"
                }`}
              >
                {service?.description?.map((item, idx) => (
                  <p
                    key={idx}
                    className={
                      item.startsWith("-")
                        ? "pl-4"
                        : "text-center text-[#3E8FB3] font-semibold"
                    }
                  >
                    {item}
                  </p>
                ))}
                {/* يمكن تعديل هذا الجزء لإضافة محتوى إضافي حسب الحاجة */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection2;
