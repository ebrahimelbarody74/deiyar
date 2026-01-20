import React from "react";
import img from "../../assets/tt.jpg"; // غيّر المسار حسب الصورة
import Title from "../title/Title";

export default function PartnerCard() {
  return (
    <div className="flex justify-center items-center py-6 md:py-10 bg-white px-4">
      <div className="w-full container">
        {/* Top Button */}
        <Title title="كن شريكنا التالي" />

        {/* Card with background */}
        <div
          className="rounded-lg md:rounded-xl bg-cover bg-center text-white flex flex-col justify-between p-5 md:p-8 h-[400px] md:h-[450px] rtl"
          style={{
            backgroundImage: `url(${img})`,
            backgroundBlendMode: "multiply",
            backgroundColor: "rgba(0,0,0,0.6)",
          }}
        >
          {/* Text content */}
          <div className="space-y-2 md:space-y-6 text-right">
            <div>
              <h3 className="text-yellow-400 font-bold text-base md:text-xl mb-2 md:mb-3">
                وليد ابراهيم
              </h3>
              <p className="text-xs md:text-sm text-gray-300 mb-4 md:mb-6">صاحب منزل خاص</p>
            </div>
            <p className="text-xs md:text-base mb-4 md:mb-6 leading-relaxed">
              نسبه العوائد مقارنة بالإيجار التقليدي السنوي اكثر من 200% على
              الشقه الواحده
            </p>
            <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">
              كن شريكنا التالي الان
            </h2>
            <p className="text-xs md:text-base mb-6 md:mb-8">
              زد دخل عقارك وسجله بالمنصه السريع نفوذاً
            </p>
          </div>

          {/* Bottom button */}
          <div className="mt-4 md:mt-6">
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 md:py-3 px-6 md:px-8 rounded-full shadow-md transition duration-300 hover:scale-105 mx-auto justify-center align-center flex text-sm md:text-base"
            >
              سجل الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
