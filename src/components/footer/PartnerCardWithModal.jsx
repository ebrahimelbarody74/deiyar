import React, { useState } from "react";
import FormModal from "./FormModal";

export default function PartnerCardWithModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#1a1a1a] text-white p-8 rounded-xl w-full max-w-md mx-auto text-center rtl">
      <h2 className="text-xl font-bold mb-3">كن شريكنا التالي</h2>
      <p className="text-sm mb-2">زد دخل عقارك وسجله بالمنصه السريع نفوذاً</p>
      <p className="text-sm mb-4">
        نسبه العوائد مقارنة بالإيجار التقليدي السنوي اكثر من 200% على الشقه
        الواحده
      </p>
      <button
        onClick={() => setOpen(true)}
        className="bg-sky-700 hover:bg-sky-800 text-white font-bold py-2 px-6 rounded-lg transition"
      >
        سجل الآن
      </button>

      {open && <FormModal onClose={() => setOpen(false)} />}
    </div>
  );
}
