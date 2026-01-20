import React from "react";

function TitleButton({ title = "تعرف على خدماتنا" }) {
  return (
    <div
      style={{
        boxShadow: "10px 4px 4px 0px #00000040",
        width: "fit-content",
        display: "flex",
        justifyContent: "center",
        margin: "auto",
        padding: "10px 40px",
        borderRadius: "30px",
        backgroundColor: "#3E8FB3",
        marginBottom: "20px",
      }}
    >
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
  );
}

export default TitleButton;
