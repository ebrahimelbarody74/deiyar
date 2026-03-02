import React from "react";
import { FaStar, FaUser } from "react-icons/fa6";
// import { HiOutlineOfficeBuilding } from "react-icons/hi2";
import img from "../../assets/the-silent-traveller-in-the-hospitality-industry.jpg"; // Placeholder for the image
import { HiOutlineOfficeBuilding } from "react-icons/hi";
export default function TestimonialsSection({}) {
  const testimonials = [
    {
      id: 1,
      name: "أحمد محمد",
      rating: 5,
      text: "تجربة رائعة مع الشركة، الخدمة ممتازة والفريق محترف جداً. أنصح بالتعامل معهم بشدة لأن مستوى الخدمة عالي جداً",
      desktopPosition: "top-8 left-8",
      mobilePosition: "top-4",
    },
    {
      id: 2,
      name: "فاطمة أحمد",
      rating: 5,
      text: "الخدمة المقدمة كانت أكثر من رائعة، والفريق كان متعاوناً جداً في حل جميع المشاكل التي واجهتنا",
      desktopPosition: "top-8 right-8",
      mobilePosition: "top-64",
    },
    {
      id: 3,
      name: "محمد علي",
      rating: 5,
      text: "شركة موثوقة ومحترفة، التعامل معهم سهل جداً والخدمة سريعة. أنصح الجميع بالتعامل معهم",
      desktopPosition: "top-[35%] left-32 -translate-y-1/2",
      mobilePosition: "top-[320px]",
    },
    {
      id: 4,
      name: "سارة محمود",
      rating: 5,
      text: "تجربة ممتازة من البداية للنهاية، الفريق محترف والخدمة عالية الجودة. شكراً لكم على هذه الخدمة المميزة",
      desktopPosition: "top-[35%] right-32 -translate-y-1/2",
      mobilePosition: "top-[480px]",
    },
    {
      id: 5,
      name: "عبدالله حسن",
      rating: 5,
      text: "الخدمة المقدمة تفوق التوقعات، والفريق دائماً متاح للمساعدة. أفضل شركة تعاملت معها",
      desktopPosition: "top-[55%] left-1/2 -translate-x-full -mr-4",
      mobilePosition: "top-[640px]",
    },
    {
      id: 6,
      name: "مريم خالد",
      rating: 5,
      text: "شركة رائعة وخدمة مميزة، الفريق محترف ومتعاون. أنصح بشدة بالتعامل معهم",
      desktopPosition: "top-[55%] left-1/2 ml-4",
      mobilePosition: "top-[800px]",
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`w-3 h-3 ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with businessman image effect */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-black/50 z-[1]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: img
              ? `url(${img})`
              : "url('https://via.placeholder.com/1920x1080')",
          }}
        />
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block relative z-10 container mx-auto px-4 py-16 h-screen">
        {/* Testimonial Cards positioned around the center */}
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className={`absolute w-[28%] max-w-sm ${testimonial.desktopPosition}`}
          >
            <div className="bg-white rounded-xl p-5 shadow-xl min-h-[180px]">
              {/* Rating Stars */}
              <div className="flex justify-end mb-3">
                <div className="flex gap-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4 text-right">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <h4 className="font-semibold text-gray-800 text-sm">
                    {testimonial.name}
                  </h4>
                </div>
                <div className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-medium">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Center Logo and Rating */}
        <div className=" flex flex-col items-center">
          <div className="bg-white rounded-full p-8 mb-6 shadow-2xl">
            <HiOutlineOfficeBuilding className="w-16 h-16 text-blue-600" />
          </div>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-white text-3xl font-bold">5</span>
            <div className="flex gap-1">{renderStars(5)}</div>
          </div>
        </div>

        {/* Bottom Text and Button */}
        {/* <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
          <h2 className="text-white text-3xl font-bold mb-4">
            آراء عملائنا عنا من يقضي ضميرنا
          </h2>
          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            نحن نؤمن بقوة آراء عملائنا في مساعدتنا على التطوير من جودة الخدمات
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg">
            شاهد جميع التقييمات
          </button>
        </div> */}
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden relative z-10 px-4 py-8 min-h-screen">
        {/* Center Logo and Rating */}
        <div className="flex flex-col items-center mb-8 pt-8">
          <div className="bg-white rounded-full p-6 mb-4 shadow-2xl">
            {/* <HiOutlineOfficeBuilding className="w-12 h-12 text-blue-600" /> */}
          </div>

          <div className="flex items-center gap-2 mb-6">
            <span className="text-white text-2xl font-bold">5</span>
            <div className="flex gap-1">{renderStars(5)}</div>
          </div>
        </div>

        {/* Mobile Testimonials - Vertical Stack */}
        <div className="space-y-6 mb-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl p-4 shadow-xl mx-4"
            >
              {/* Rating Stars */}
              <div className="flex justify-end mb-3">
                <div className="flex gap-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4 text-right">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <h4 className="font-semibold text-gray-800 text-sm">
                    {testimonial.name}
                  </h4>
                </div>
                <div className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-medium">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text and Button */}
        <div className="text-center px-4 pb-8">
          <h2 className="text-white text-xl font-bold mb-4">
            آراء عملائنا عنا من يقضي ضميرنا
          </h2>
          <p className="text-white/90 text-base mb-6">
            نحن نؤمن بقوة آراء عملائنا في مساعدتنا على التطوير من جودة الخدمات
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg">
            شاهد جميع التقييمات
          </button>
        </div>
      </div>
    </div>
  );
}
