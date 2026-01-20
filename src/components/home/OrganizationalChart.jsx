import React from "react";
import {
  FaUser,
  FaUsers,
  //   FaShoppingCart,
  FaDiamond,
  FaShield,
  FaGlobe,
} from "react-icons/fa6";
import { HiUser } from "react-icons/hi2";
import img from "../../assets/icon-park-solid_shopping.png";
import img1 from "../../assets//ion_ticket-sharp (1).png";
import img2 from "../../assets/ion_ticket-sharp.png";
import img3 from "../../assets/mdi_account-eye.png";
import img4 from "../../assets/mdi_account-tie (1).png";
import img5 from "../../assets/mdi_account-tie.png";
import img6 from "../../assets/fluent_person-20-filled.png";
import img7 from "../../assets/medical-icon_social-services.png";
import arrow from "../../assets/Frame 1171275595 --_ Frame 1171275594.png";
import Title from "../title/Title";
export default function OrganizationalChart() {
  return (
    <div className="min-h-screen p-6">
      {/* Background image overlay */}
      <Title title={"الهيكل التنظيمي"} />
      <div
        className="relative min-h-screen bg-cover bg-center rounded-xl overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('data:image/svg+xml;base64,${btoa(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect fill="#4a90a4" width="1200" height="800"/><g fill="#ffffff" opacity="0.1"><circle cx="300" cy="200" r="100"/><circle cx="900" cy="300" r="150"/><circle cx="600" cy="500" r="80"/></g></svg>'
          )}')`,
        }}
      >
        <div className="relative z-10 p-8">
          {/* CEO Level */}
          <div className="flex justify-center mb-0">
            <div className="bg-[#3E8FB3] text-white rounded-xl p-6 text-center shadow-lg min-w-full md:min-w-[280px]">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img6} alt="" className="w-7  h-7" />
              </div>
              <h2 className="text-xl font-bold mb-2">مؤسس الشركة</h2>
              <p className="text-blue-100 text-sm">هشام الدبيخى</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center mb-0">
            {/* <div className="w-0.5 h-8 bg-white"></div> */}
            {/* <div className="absolute w-3 h-3 bg-white rotate-45 transform translate-y-6"></div> */}
            <img src={arrow} alt="" />
          </div>

          {/* Executive Director */}
          <div className="flex justify-center mb-0">
            <div className="bg-white rounded-xl p-6 text-center shadow-lg min-w-full md:min-w-[280px]">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img5} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                المدير التنفيذي
              </h3>
              <p className="text-gray-600 text-sm">المتحدث هيثام الدبيس</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center mb-0">
            {/* <div className="w-0.5 h-8 bg-white"></div>
            <div className="absolute w-3 h-3 bg-white rotate-45 transform translate-y-6"></div> */}
            <img src={arrow} alt="" />
          </div>

          {/* Department Heads Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
            {/* Marketing Manager */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                خلود خليفة
              </h3>
              <p className="text-gray-600 text-sm">مديرة التسويق</p>
            </div>

            {/* Reservations Manager */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img2} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                اسلام مصطفى
              </h3>
              <p className="text-gray-600 text-sm">مدير الحجوزات</p>
            </div>

            {/* HR Manager */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img3} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                ميرنا محمد
              </h3>
              <p className="text-gray-600 text-sm">مديرة الموارد البشرية</p>
            </div>

            {/* Field Operations Manager */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img5} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                محمد رسام
              </h3>
              <p className="text-gray-600 text-sm">مدير العمليات الميدانية</p>
            </div>
          </div>

          {/* Employees Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Booking Employee */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img2} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                ايه احمد
              </h3>
              <p className="text-gray-600 text-sm">موظفة حجوزات</p>
            </div>

            {/* Booking Employee */}
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div
                className=" rounded-full w-12 h-12 flex justify-center items-center m-auto mb-4"
                style={{ boxShadow: "0.5px 0.5px 5px 0.5px #00000026" }}
              >
                <img src={img2} alt="" className="w-7  h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                عمر الشيمي
              </h3>
              <p className="text-gray-600 text-sm">موظف حجوزات</p>
            </div>
          </div>

          {/* Connecting Lines */}
        </div>
      </div>
    </div>
  );
}
