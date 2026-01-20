import Cookies from "js-cookie";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  const lang = Cookies.get("lang") || "en";
  console.log(error);
  // error,
  return (
    <div className="w-full sm:w-5/6 flex flex-col items-center  p-2 mx-auto mt-4">
      <img
        src="/assets-react/Error.svg"
        alt="error"
        className=" w-40 h-40 sm:w-80 sm:h-80 rounded-md my-2 object-contain"
      />
      <p className=" text-gray-800 font-medium sm:text-xl text-lg  m-1">
        {lang === "ar" ? "عذراً، حدث خطأ ما:" : "Sorry, Something went wrong:"}
      </p>
      {/* <span className="text-red-400 font-medium mx-2 ">{error.message}</span> */}
      <button
        onClick={() => {
          resetErrorBoundary();
        }}
        className="py-1 px-2 hover:bg-opacity-90 bg-indigo-600 text-white  rounded-md mx-auto mt-2 max-w-[150px]  w-5/6 "
      >
        {lang === "ar" ? "حاول مرة أخرى" : "Try again"}
      </button>
    </div>
  );
};

export default ErrorFallback;
