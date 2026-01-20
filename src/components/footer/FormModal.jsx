import React, { useState } from "react";
import {
  FiUser,
  FiPhone,
  FiMail,
  FiLayers,
  FiHome,
  FiGrid,
  FiMapPin,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { useSendPeopleMutation } from "../../features/home/homeStateApi";

// 🔒 Input with icon
const InputWithIcon = ({ icon: Icon, ...props }) => (
  <div className="relative">
    <input
      {...props}
      className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#717375] text-black"
    />
    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
      <Icon className="text-gray-400" />
    </div>
  </div>
);

export default function FormModal({ onClose }) {
  const [sendPeople, { isLoading }] = useSendPeopleMutation();

  const [role, setRole] = useState("مالك");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    units: "",
    unitType: "",
    rooms: "",
    location: "",
    role: "مالك",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setFormData((prev) => ({
      ...prev,
      role: newRole,
    }));
  };

  const validateForm = () => {
    const { name, phone, email, units, unitType, rooms, location, role } =
      formData;

    if (!name || !phone || !email) {
      return "الاسم، الهاتف والبريد الإلكتروني مطلوبة";
    }

    if (role === "مالك") {
      if (!units || !unitType || !rooms || !location) {
        return "برجاء إدخال كافة البيانات الخاصة بالمالك";
      }
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      toast.error(error);
      return;
    }

    const payload =
      role === "مالك"
        ? {
            type: "مالك",
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            unit_count: Number(formData.units),
            unit_type: formData.unitType,
            room_count: Number(formData.rooms),
            location: formData.location,
          }
        : {
            type: "مستأجر",
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
          };

    try {
      await sendPeople(payload).unwrap();
      toast.success("تم الإرسال بنجاح 🎉");
      onClose();
    } catch (err) {
      toast.error("حدث خطأ أثناء الإرسال ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
      <div
        className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative text-black"
        dir="rtl"
      >
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-600 text-xl font-bold"
        >
          &times;
        </button>

        {/* اختيار الدور */}
        <div className="flex justify-center mb-6 gap-2">
          <button
            className={`px-4 py-1 rounded-full font-bold ${
              role === "مالك"
                ? "bg-sky-700 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
            onClick={() => handleRoleChange("مالك")}
          >
            مالك
          </button>
          <button
            className={`px-4 py-1 rounded-full font-bold ${
              role === "مستأجر"
                ? "bg-sky-700 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
            onClick={() => handleRoleChange("مستأجر")}
          >
            مستأجر
          </button>
        </div>

        <h2 className="text-right text-lg font-bold mb-4">أضف معلوماتك</h2>

        <form onSubmit={handleSubmit} className="space-y-3 text-right">
          <InputWithIcon
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="الاسم"
            icon={FiUser}
          />
          <InputWithIcon
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="رقم الهاتف"
            icon={FiPhone}
          />
          <InputWithIcon
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="البريد الإلكتروني"
            icon={FiMail}
          />

          {role === "مالك" && (
            <>
              <InputWithIcon
                type="number"
                name="units"
                value={formData.units}
                onChange={handleChange}
                placeholder="عدد الوحدات"
                icon={FiLayers}
              />

              <div className="relative">
                <select
                  name="unitType"
                  value={formData.unitType}
                  onChange={handleChange}
                  className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#717375] text-black appearance-none"
                >
                  <option value="">نوع الوحدات</option>
                  <option value="شقة">شقة</option>
                  <option value="سكني">سكني</option>
                  <option value="تجاري">تجاري</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <FiHome className="text-gray-400" />
                </div>
              </div>

              <InputWithIcon
                type="number"
                name="rooms"
                value={formData.rooms}
                onChange={handleChange}
                placeholder="عدد الغرف"
                icon={FiGrid}
              />
              <InputWithIcon
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="الموقع"
                icon={FiMapPin}
              />
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sky-700 text-white py-2 rounded-lg font-bold hover:bg-sky-800 transition flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
            ) : (
              "إرسال"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
