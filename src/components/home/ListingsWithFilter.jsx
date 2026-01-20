import React, { useState } from "react";
import Title from "../title/Title";

const ListingsWithFilter = ({ data }) => {
  const [activeCategory, setActiveCategory] = useState(data[0]?.name || "");

  const activeUnit = data.find((unit) => unit.name === activeCategory);
  const apartments = activeUnit?.apartments || [];

  return (
    <div className="py-6 md:py-8 px-4 max-w-7xl mx-auto" dir="rtl">
      <Title title="وحدات ديار" />

      {/* ✅ فلترة الفئات */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {data.map((unit) => (
          <button
            key={unit.id}
            onClick={() => setActiveCategory(unit.name)}
            className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full border text-xs md:text-sm font-semibold transition duration-300 ${
              activeCategory === unit.name
                ? "bg-[#0D74A0] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {unit.name}
          </button>
        ))}
      </div>

      {/* ✅ الكروت مع الأنيميشن */}
      <div className="grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {apartments.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full text-sm">
            لا توجد نتائج في هذه الفئة.
          </p>
        ) : (
          apartments.map((item) => (
            <div
              key={`${activeCategory}-${item.id}`}
              className="bg-white rounded-lg md:rounded-xl shadow-md overflow-hidden border hover:shadow-lg transition-all duration-500 opacity-0 animate-fade-in"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 md:h-44 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-xs md:text-sm">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-blue-500 mt-2">
                  <span>📍</span>
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListingsWithFilter;
