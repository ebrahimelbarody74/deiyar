import { toast } from "react-hot-toast";
// import CartNotification from "../components/cart-notification/CartNotification";
import Cookies from "js-cookie";
import { IoClose } from "react-icons/io5";

// Define the showToast function that takes type, message, and product as parameters
const showToast = (type, message, product) => {
  const lang = Cookies.get("lang") || "en";
  const animateClass =
    lang === "ar" ? "animate-slideleftFast" : "animate-sliderightFast";
  // Define common options for toast notifications
  const commonOptions = {
    duration: 400000,
    position: "top-center",
  };

  // Create a reusable message component
  const messageComponent = (
    <div className="text-center flex items-center justify-center flex-col min-w-[200px] pt-5">
      {type === "success" ? (
        <div className="bg-[#27AE6080] w-16 h-16 flex items-center justify-center rounded-full ">
          <svg
            width="40"
            height="29"
            viewBox="0 0 40 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.7199 28.1147L0.736543 17.1932C-0.362099 15.9155 -0.215205 13.9928 1.06705 12.9007C2.21466 11.9242 3.907 11.9242 5.05155 12.9007L13.8958 21.6622L34.9505 0.731913C36.2359 -0.360236 38.1669 -0.214211 39.2655 1.06351C40.2448 2.20129 40.2448 3.88363 39.2655 5.02141L16.038 28.1147C14.8445 29.2951 12.9134 29.2951 11.7199 28.1147Z"
              fill="#27AE60"
            />
          </svg>
        </div>
      ) : (
        <div className="bg-[#F61F324D] w-16 h-16 flex items-center justify-center rounded-full ">
          <IoClose className="text-5xl font-bold  text-[#F61F32]" />
        </div>
      )}

      <h3 className="text-[#232530] font-bold text-xl py-4">{message}</h3>

      <span className="text-sm text-neutral-800">
        your changes has been made successfully
      </span>
      <button
        onClick={() => toast.dismiss()} // Dismiss the toast
        className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none  "
      >
        Close
      </button>
    </div>
  );

  // Define an object with different toast types and their corresponding functions

  const toastTypes = {
    // Custom toast for adding to cart
    addToCart: () =>
      toast.custom(
        (t) => (
          <div
            className={`${
              t.visible ? animateClass : "hidden"
            } max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-green-200`}
          >
            {/* <CartNotification product={product} t={t} /> */}
          </div>
        ),
        {
          id: "cart-toast",
          duration: 2000,
          position: "top-right",
        }
      ),
    // Loading toast
    loading: () => toast.loading(message, commonOptions),
    // Clear all toasts
    clear: () => toast.dismiss(),
    // Info toast
    info: () => toast(() => messageComponent, commonOptions),
    // Error toast
    error: () => toast.error(() => messageComponent, commonOptions),
    // Success toast
    success: () => toast.success(() => messageComponent, commonOptions),
  };

  // Return the appropriate toast function based on the type, or null if type doesn't exist
  return toastTypes[type] ? toastTypes[type]() : null;
};

export default showToast;
// import { toast } from "react-hot-toast";
// import CartNotification from "../components/cart-notification/CartNotification";

// const showToast = (type, message, product) => {
//   if (type === "addToCart") {
//     return toast.custom(
//       (t) => (
//         <div
//           className={`${
//             t.visible ? "animate-slideDownFast " : "animate-slideupFast hidden"
//           } max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-green-200`}
//         >
//           <CartNotification product={product} t={t} />
//         </div>
//       ),
//       {
//         id: "cart-toast", // Unique ID to prevent multiple toasts
//         duration: 3000, // Toast will stay until dismissed
//         position: "top-right",
//       }
//     );
//     // return toast.custom(<CartNotification product={product} />, {
//     //   position: "top-right",
//     //   duration: 3000,
//     // });
//   }
//   if (type === "loading") {
//     return toast.loading(message);
//   }
//   if (type === "clear") {
//     return toast.dismiss();
//   }
//   if (type === "info") {
//     return toast(
//       () => <span className="text-sm text-neutral-800">{message}</span>,
//       { duration: 4000 }
//     );
//   }
//   if (type === "error") {
//     return toast.error(
//       () => <span className="text-sm text-neutral-800">{message}</span>,
//       { duration: 4000 }
//     );
//   }
//   if (type === "success") {
//     return toast.success(
//       () => <span className="text-sm text-neutral-800">{message}</span>,
//       { duration: 4000 }
//     );
//   }
// };
// export default showToast;
