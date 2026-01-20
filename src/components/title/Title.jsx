import React from "react";

function Title({ title, color, className }) {
  return (
    <div className={`text-center mb-10 ${className}`}>
      <button
        className={`${
          color == "white"
            ? "text-white border-[white]"
            : "text-[#1F89C3] border-[#1F89C3]"
        } border border-[#1F89C3] px-4 py-1 rounded-full text-xl hover:bg-[#1F89C3] hover:text-white transition font-semibold`}
      >
        {title}
      </button>
    </div>
  );
}

export default Title;
