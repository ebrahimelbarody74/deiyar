import React from "react";
import { useGetHomePostsQuery } from "../../features/home/homeStateApi";
import img from "../../assets/ac4efbadd634eaf58632fbd176238681.jpeg";
import logo from "../../assets/Logo 1  1.png";
import PartnerCardWithModal from "./PartnerCardWithModal";
import { Link } from "react-router-dom";
const Footer = () => {
  // Fetch home posts data
  const {
    data: homePosts = [],
    isLoading,
    isFetching,
  } = useGetHomePostsQuery();
  return (
    <footer className="relative  text-gray-700 pt-10 bg-[#000]">
      {/* طبقة الشفافية */}
      <div className="relative z-10 max-w-10xl mx-auto px-6 grid md:grid-cols-3 gap-8 min-h-[50vh]">
        {/* الشعار */}
        <div className="flex gap-10  items-center flex-col">
          <img src={logo} alt="شعار ديار" className="w-32 md:w-32" />
          <PartnerCardWithModal />
        </div>

        {/* الرئيسية */}
        <div>
          <h3 className="font-bold text-[#fff] mb-10 text-xl">الرئيسية</h3>
          <ul className="space-y-5">
            <li>
              <Link
                to={"/services"}
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                خدماتنا
              </Link>
            </li>
            <li>
              <Link
                to={"/about"}
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                من نحن
              </Link>
            </li>{" "}
            <li>
              <Link
                to={"/start"}
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                كيف ابدأ{" "}
              </Link>
            </li>{" "}
            <li>
              <Link
                to={"/packages"}
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                الباقات
              </Link>
            </li>
            {/* <li>
              <a
                href="#"
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                شهادات
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                أعضاء مجلس الإدارة
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline text-[#717375] text-lg mb-2"
              >
                العلامات التجارية
              </a>
            </li> */}
          </ul>
        </div>

        {/* تفاصيل العمل */}
        <div>
          <h3 className="font-bold text-[#fff] mb-10 text-xl">تفاصيل العمل</h3>
          <ul className="space-y-5 text-sm">
            <li className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.61 6.01C14.43 6.26 14.3 6.49 14.21 6.71C14.12 6.92 14.07 7.13 14.07 7.32C14.07 7.56 14.14 7.8 14.28 8.03C14.41 8.26 14.6 8.5 14.84 8.74L15.6 9.53C15.71 9.64 15.76 9.77 15.76 9.93C15.76 10.01 15.75 10.08 15.73 10.16C15.7 10.24 15.67 10.3 15.65 10.36C15.47 10.69 15.16 11.12 14.72 11.64C14.27 12.16 13.79 12.69 13.27 13.22C12.73 13.75 12.21 14.24 11.68 14.69C11.16 15.13 10.73 15.43 10.39 15.61C10.34 15.63 10.28 15.66 10.21 15.69C10.13 15.72 10.05 15.73 9.96 15.73C9.79 15.73 9.66 15.67 9.55 15.56L8.79 14.81C8.54 14.56 8.3 14.37 8.07 14.25C7.84 14.11 7.61 14.04 7.36 14.04C7.17 14.04 6.97 14.08 6.75 14.17C6.53 14.26 6.3 14.39 6.05 14.56L2.74 16.91C2.48 17.09 2.3 17.3 2.19 17.55C2.09 17.8 2.03 18.05 2.03 18.33C2.03 18.69 2.11 19.06 2.28 19.42C2.45 19.78 2.67 20.12 2.96 20.44C3.45 20.98 3.99 21.37 4.6 21.62C5.2 21.87 5.85 22 6.55 22C7.57 22 8.66 21.76 9.81 21.27C10.96 20.78 12.11 20.12 13.25 19.29C14.4 18.45 15.49 17.52 16.53 16.49C17.56 15.45 18.49 14.36 19.32 13.22C20.14 12.08 20.8 10.94 21.28 9.81C21.76 8.67 22 7.58 22 6.54C22 5.86 21.88 5.21 21.64 4.61C21.4 4 21.02 3.44 20.49 2.94C19.85 2.31 19.15 2 18.41 2C18.13 2 17.85 2.06 17.6 2.18C17.34 2.3 17.11 2.48 16.93 2.74"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span className="text-[#717375] text-lg" dir="ltr">
                {homePosts?.data?.meta?.phone}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.9999 14.1699C9.86988 14.1699 8.12988 12.4399 8.12988 10.2999C8.12988 8.15994 9.86988 6.43994 11.9999 6.43994C14.1299 6.43994 15.8699 8.16994 15.8699 10.3099C15.8699 12.4499 14.1299 14.1699 11.9999 14.1699ZM11.9999 7.93994C10.6999 7.93994 9.62988 8.99994 9.62988 10.3099C9.62988 11.6199 10.6899 12.6799 11.9999 12.6799C13.3099 12.6799 14.3699 11.6199 14.3699 10.3099C14.3699 8.99994 13.2999 7.93994 11.9999 7.93994Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M11.9997 22.76C10.5197 22.76 9.02969 22.2 7.86969 21.09C4.91969 18.25 1.65969 13.72 2.88969 8.33C3.99969 3.44 8.26969 1.25 11.9997 1.25C11.9997 1.25 11.9997 1.25 12.0097 1.25C15.7397 1.25 20.0097 3.44 21.1197 8.34C22.3397 13.73 19.0797 18.25 16.1297 21.09C14.9697 22.2 13.4797 22.76 11.9997 22.76ZM11.9997 2.75C9.08969 2.75 5.34969 4.3 4.35969 8.66C3.27969 13.37 6.23969 17.43 8.91969 20C10.6497 21.67 13.3597 21.67 15.0897 20C17.7597 17.43 20.7197 13.37 19.6597 8.66C18.6597 4.3 14.9097 2.75 11.9997 2.75Z"
                  fill="#3E8FB3"
                />
              </svg>

              <span className="text-[#717375] text-lg">
                {homePosts?.data?.meta?.address}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5H7"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M2 16.5H8"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M2 12.5H5"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <span className="text-[#717375] text-lg">
                {homePosts?.data?.meta?.email}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M25 13C25 19.624 19.624 25 13 25C6.376 25 1 19.624 1 13C1 6.376 6.376 1 13 1C19.624 1 25 6.376 25 13Z"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17.4507 16.8158L13.7307 14.5958C13.0827 14.2118 12.5547 13.2878 12.5547 12.5318V7.61182"
                  stroke="#3E8FB3"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span className="text-[#717375] text-lg">
                مواعيد العمل من الأحد للخميس
              </span>
            </li>
          </ul>

          {/* Icons - فيسبوك، انستغرام، تيك توك، سناب */}
          <div className="flex mt-4 gap-3 rtl:space-x-reverse text-[#3E8FB3]">
            <a
              href="https://www.facebook.com/profile.php?id=61564872933495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:scale-110 hover:bg-white/10 transition-all cursor-pointer shrink-0"
              aria-label="فيسبوك"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/deiyar_nk?igsh=MW03MTR6bXQwbndkaw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:scale-110 hover:bg-white/10 transition-all cursor-pointer shrink-0"
              aria-label="انستغرام"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@deiyar_elnokhba"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:scale-110 hover:bg-white/10 transition-all cursor-pointer shrink-0"
              aria-label="تيك توك"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
              </svg>
            </a>
            <a
              href="https://www.snapchat.com/add/deiyar_elnokhba?share_id=QbZX-g7NSE2gZr9IKiSOmA&locale=ar_EG@numbers=latn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:scale-110 hover:bg-white/10 transition-all cursor-pointer shrink-0"
              aria-label="سناب شات"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.855.599-1.785 1.273-3.592 1.273-.06 0-.119-.015-.18-.015h-.149c-1.807 0-2.737-.674-3.592-1.273-.599-.42-1.107-.779-1.707-.884-.314-.06-.614-.074-.914-.074-.508 0-.913.059-1.272.135-.226.043-.404.074-.539.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.045-.195-.105-.479-.165-.57-1.872-.283-2.905-.702-3.146-1.271-.031-.075-.045-.149-.045-.225-.015-.239.165-.465.42-.509 3.264-.539 4.731-3.879 4.791-4.014l.015-.015c.18-.345.224-.644.119-.868-.195-.45-.884-.675-1.333-.81-.135-.045-.255-.09-.345-.119-.823-.329-1.212-.719-1.212-1.168 0-.359.284-.689.734-.838.15-.06.33-.09.509-.09.12 0 .299.015.464.104.374.181.733.285 1.033.301.198 0 .326-.045.401-.09-.008-.165-.018-.33-.03-.51l-.003-.06c-.104-1.628-.23-3.654.299-4.847 1.583-3.545 4.94-3.821 5.93-3.821z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="relative z-10 text-center text-sm text-white mt-6 border-t p-4 bg-[#000]">
        جميع الحقوق محفوظة ©
        <span className="text-white font-semibold"> @diyar </span> 2024
      </div>
    </footer>
  );
};

export default Footer;
