import house from "../../assets/house.svg";

const KnowManagement = ({ our_departments }) => {
  return (
    <div className="page-section bg-white py-10">
      <div className="container mx-auto px-4">
        {/* Council Section Header */}
        <div className="text-center mb-10">
          <button className="text-[#1F89C3] border border-[#1F89C3] px-4 py-1 rounded-full text-xl hover:bg-[#1F89C3] hover:text-white transition font-semibold">
            تعرف علي ادارتنا
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-10 text-right font-[Cairo] font-medium text-[20px] leading-[100%] tracking-[0%] md:container mx-auto">
          {our_departments?.map((step, index) => (
            <div
              key={index}
              className="   w-full lg:w-[30%] rounded-xl shadow  p-4 rounded-lg shadow-md w-full sm:w-[40%] lg:w-[35%] border"
            >
              <div className="flex gap-5 items-center mb-3 justify-center flex-col text-[#0E1924]">
                <div className="bg-[#3e8fb3] flex justify-center items-center rounded-full p-3 text-5xl font-bold text-white">
                  {index < 9 ? `0${index + 1}` : index + 1}
                </div>
                <h3 className="text-xl font-bold text-[#2D2C2C]">
                  {step.title}
                </h3>
              </div>
              {/* <img
                src={step.image}
                alt={step.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              /> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowManagement;
