import React, { useState } from "react";

const TextField = ({ label, type = "text", value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative w-full">
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => setIsFocused(e.target.value !== "")}
        className="peer w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder=" "
      />
      <label
        className={`absolute left-3 top-[-10px] bg-white px-2 text-gray-500 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-blue-500 ${
          isFocused || value ? "text-sm" : "text-base"
        }`}
      >
        {label}
      </label>
    </div>
  );
};

export default TextField;
