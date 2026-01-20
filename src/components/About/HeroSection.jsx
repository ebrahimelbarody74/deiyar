import React from "react";
import img from "../../assets/Group 1000001344.png";
import Title from "../title/Title";
const HeroSection = () => {
  const heroSectionStyle = {
    backgroundImage: `url("${img}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <section className="hero-section text-white py-16" style={heroSectionStyle}>
      <Title title={" القيم والامانه المهنيه"} color="white" />

      <div className="container mx-auto px-6">
        <h3 className="text-md md:text-4xl font-bold mb-4">القيم:</h3>
        <p className="text-lg mb-8 max-w-7xl leading-relaxed">
          تؤمن ديار النخبة ان العائد على القيم يرتبط شرطيا بنمو ايراداتها. ومن
          هذا المنطق فإننا ملتزمون بتبني القيم التي من شأنها ان تؤثر على النمو
          وأن تخلق قيمة هامة لعملاؤنا وفريق عملنا على المدى الطويل.
        </p>
      </div>
      <div className="container mx-auto px-6">
        <h3 className="text-md md:text-4xl font-bold mb-4">الامانة المهنية:</h3>
        <p className="text-lg mb-8 max-w-7xl leading-relaxed">
          تؤمن ديار النخبة ان العائد على القيم يرتبط شرطيا بنمو ايراداتها. ومن
          هذا المنطق فإننا ملتزمون بتبني القيم التي من شأنها ان تؤثر على النمو
          وأن تخلق قيمة هامة لعملاؤنا وفريق عملنا على المدى الطويل.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
