import React from "react";
import { motion } from "framer-motion";
import bgImage from "../../assets/0001-living-and-dinning-room-3d-model-c43a4fd390.jpg";
import Title from "../title/Title";

const ComparisonTable = () => {
  const data = [
    [
      "جلسة تصوير احترافية",
      "سيكلفك على الأقل 500 ريال",
      "مجانية مع الدرجة الأولى",
    ],
    ["منصات التأجير", "منصتين أو أكثر", "أكثر من 25 منصة عالمية"],
    ["عملية الحجز", "متعب وقت معين", "متاح 24 ساعة / اليوم"],
    [
      "التسعير",
      "التجربة والمحاولة في التسعير",
      "تحديثات تسعير ديناميكي مستندة إلى الإنتاج 3-2 مرات/اليوم",
    ],
    ["التعامل مع الضيوف", "ستنتظر كل وقتك", "فريق ضيافة متخصص"],
    [
      "المخزون واللوازم",
      "لا هو متاح",
      "موفرين اللوازم الاحتياج بأسعار منافسة والتسليم مباشر",
    ],
    ["الصيانة والتجديد", "ستأخذ من وقتك", "فريق هندسي داخلي وصيانات دورية"],
    ["الكشوف المالية", "EXCEL SHEET", "ملفات مالية شاملة إلكترابيًا ومراجعة"],
    ["تحليلات السوق", "مستوى بسيط", "تقارير دورية بناءً على السوق"],
  ];

  return (
    <div className="py-6 md:py-16 px-2 md:px-4" dir="rtl">
      <div className="container mx-auto bg-white bg-opacity-10 rounded-lg md:rounded-xl overflow-hidden">
        <Title title={"قارن بنفسك"} />

        {/* جدول بخلفية صورة واضحة */}
        <div
          className="relative bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage})`,
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
          <motion.div 
            className="relative z-10 overflow-x-auto scrollbar-thin"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <table className="w-full text-white text-center min-w-[500px] md:min-w-0">
              <thead>
                <motion.tr 
                  className="bg-white bg-opacity-10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <th className="py-2 md:py-4 px-1 md:px-2 font-bold text-xs md:text-base whitespace-normal">
                    وجه المقارنة
                  </th>
                  <th className="py-2 md:py-4 px-1 md:px-2 font-bold text-xs md:text-base whitespace-normal">
                    العمل بذاتك
                  </th>
                  <th className="py-2 md:py-4 px-1 md:px-2 font-bold text-xs md:text-base whitespace-normal">
                    العمل معنا
                  </th>
                </motion.tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                    className={`${
                      idx % 2 === 0
                        ? "bg-white bg-opacity-5"
                        : "bg-white bg-opacity-0"
                    }`}
                  >
                    <td className="py-2 md:py-5 px-1 md:px-2 text-[10px] md:text-xl font-semibold leading-tight md:leading-normal">
                      {row[0]}
                    </td>
                    <td className="py-2 md:py-5 px-1 md:px-2 text-[10px] md:text-base leading-tight md:leading-normal">
                      {row[1]}
                    </td>
                    <td className="py-2 md:py-5 px-1 md:px-2 text-[10px] md:text-base leading-tight md:leading-normal">
                      {row[2]}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
