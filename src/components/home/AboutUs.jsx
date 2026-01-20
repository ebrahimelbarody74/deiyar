import React from "react";
import TitleButton from "../TitleButton/TitleButton";

const AboutUs = ({ how_we_are }) => {
  return (
    <section className="bg-white py-10 px-4 md:px-20">
      {/* <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-10">
        من نحن
      </h2> */}
      <TitleButton title="  من نحن" />

      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* النص */}
        <div className="md:w-1/2 text-right space-y-4 text-base md:text-xl leading-relaxed text-black">
          <div dangerouslySetInnerHTML={{ __html: how_we_are?.text }} />
          {/* <p>
            ديار النخبة هي نتاج خبرات طويلة وشراكات استراتيجية مع كبرى الشركات
            في مجال إدارة وتشغيل الوحدات العقارية. انطلقت برؤية طموحة لقيادة
            قطاع التأجير قصير ومتوسط المدى في سوق الاقتصاد التشاركي داخل
            المملكة.
          </p>
          <p>
            نحن نعمل على تحقيق المعادلة المثالية: عائد استثماري أعلى للمالك،
            وتجربة إقامة استثنائية للضيوف.
          </p>
          <p>
            نقدّم حلول تشغيل متكاملة تجمع بين الاحتراف، الابتكار، والالتزام
            بأعلى معايير الضيافة المعتمدة محلياً وعالمياً. كما نلتزم بتوفير أعلى
            مستويات الشفافية في عمليات الإدارة بما يواكب تطلعات ملاك الوحدات
            ونيل رضاهم.
          </p>
          <p className="font-semibold text-gray-800">
            في ديار النخبة، لا ندير وحدتك فقط... بل نرتقي بها.
          </p> */}
        </div>

        {/* الصورة */}
        <div className="md:w-1/2">
          <div className="w-full md:w-2/3 mx-auto">
            <img
              src={how_we_are?.image}
              alt="ديار النخبة"
              className="rounded-lg w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
