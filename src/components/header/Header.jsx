import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const HeaderAndNav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-[#1b9dbb] text-white px-4 py-2">
        <div className="container mx-auto flex items-center justify-between">
          <div className="text-sm">info@diyar.com</div>

          <div className="flex items-center gap-4 rtl:space-x-reverse">
            <a
              href="https://www.facebook.com/profile.php?id=61564872933495"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              aria-label="فيسبوك"
            >
              <svg
                width="20"
                height="20"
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              aria-label="انستغرام"
            >
              <svg
                width="20"
                height="20"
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              aria-label="تيك توك"
            >
              <svg
                width="20"
                height="20"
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              aria-label="سناب شات"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.855.599-1.785 1.273-3.592 1.273-.06 0-.119-.015-.18-.015h-.149c-1.807 0-2.737-.674-3.592-1.273-.599-.42-1.107-.779-1.707-.884-.314-.06-.614-.074-.914-.074-.508 0-.913.059-1.272.135-.226.043-.404.074-.539.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.045-.195-.105-.479-.165-.57-1.872-.283-2.905-.702-3.146-1.271-.031-.075-.045-.149-.045-.225-.015-.239.165-.465.42-.509 3.264-.539 4.731-3.879 4.791-4.014l.015-.015c.18-.345.224-.644.119-.868-.195-.45-.884-.675-1.333-.81-.135-.045-.255-.09-.345-.119-.823-.329-1.212-.719-1.212-1.168 0-.359.284-.689.734-.838.15-.06.33-.09.509-.09.12 0 .299.015.464.104.374.181.733.285 1.033.301.198 0 .326-.045.401-.09-.008-.165-.018-.33-.03-.51l-.003-.06c-.104-1.628-.23-3.654.299-4.847 1.583-3.545 4.94-3.821 5.93-3.821z" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow relative">
        <div className="container mx-auto flex items-center justify-between px-4 py-0">
          {" "}
          <div className="container mx-auto flex items-center  gap-10 px-4 py-0">
            {/* <img src="logo.png" alt="Logo" className="h-10" /> */}
            <a href="/">
              <svg
                width="60"
                height="70"
                viewBox="0 0 70 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M41.6602 57.4908V58.8784H55.5462C55.5462 58.8784 56.1295 59.8934 56.1295 60.9791H41.6602V63.512H58.8446C58.8446 63.512 59.4882 57.1395 55.447 56.3176H44.6307V54.1029C44.6307 54.1029 43.0512 53.865 42.3803 55.5463C42.3803 55.5463 42.2066 55.9352 41.867 56.0648C41.6479 56.1445 41.1923 56.5509 41.154 57.0053C41.1488 57.0612 41.1606 57.1175 41.1877 57.1667L41.6602 57.4908Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M36.6941 61.0615H19.8604V54.3978C19.7437 54.0038 19.4066 54.3978 19.4066 54.3978L17.6729 56.1297V63.1615L17.8401 63.328H39.3748V54.007C39.3748 54.007 37.9489 53.7925 37.3435 55.3098C37.3435 55.3098 37.1866 55.6637 36.8801 55.7752C36.6856 55.8471 36.2708 56.214 36.2378 56.6242C36.2329 56.6746 36.2435 56.7252 36.2682 56.7694L36.6934 57.0624L36.6941 61.0615Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M19.6222 47.0802V43.8239C19.6224 43.7946 19.6294 43.7657 19.6424 43.7395C19.6554 43.7132 19.6742 43.6902 19.6973 43.6723L19.9436 43.4843C19.9625 43.4466 19.9706 43.4044 19.967 43.3624C19.9417 43.0189 19.6306 42.7143 19.4809 42.6495C19.2488 42.5568 19.1302 42.2606 19.1302 42.2606C18.672 40.9896 17.5935 41.1691 17.5935 41.1691V46.819L14.356 50.0565V53.8229C14.356 53.8229 14.4648 54.0822 14.7267 53.8229L16.4832 52.0664V50.9237L19.6228 47.8049L19.6222 47.0802Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M11.1215 64.5742C11.1215 64.5742 11.0709 63.8963 11.3373 63.5592C11.3373 63.5592 11.5318 63.4484 11.699 63.6701C11.699 63.6701 12.1566 64.3636 12.7296 64.3636H13.6493C14.2812 64.3636 14.5489 63.6999 14.5956 63.1321V55.5073C14.5964 55.2269 14.7086 54.9584 14.9073 54.7606L17.802 51.8667V50.8633L19.574 49.09C19.574 49.09 19.795 48.8366 19.8663 49.0965V52.7831L16.6133 56.0362V63.5489C16.6133 63.5489 16.4409 65.9263 14.0738 65.9263H13.1366C13.1366 65.9263 11.1481 65.9917 11.1215 64.5742Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M33.8023 67.7652C34.5851 67.7652 35.2198 67.1886 35.2198 66.4773C35.2198 65.7661 34.5851 65.1895 33.8023 65.1895C33.0194 65.1895 32.3848 65.7661 32.3848 66.4773C32.3848 67.1886 33.0194 67.7652 33.8023 67.7652Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M33.802 68.1021C34.3329 68.1021 34.7632 67.3746 34.7632 66.4772C34.7632 65.5798 34.3329 64.8523 33.802 64.8523C33.2712 64.8523 32.8408 65.5798 32.8408 66.4772C32.8408 67.3746 33.2712 68.1021 33.802 68.1021Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M36.8628 67.7652C37.6457 67.7652 38.2803 67.1886 38.2803 66.4773C38.2803 65.7661 37.6457 65.1895 36.8628 65.1895C36.0799 65.1895 35.4453 65.7661 35.4453 66.4773C35.4453 67.1886 36.0799 67.7652 36.8628 67.7652Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M36.8626 68.1021C37.3934 68.1021 37.8238 67.3746 37.8238 66.4772C37.8238 65.5798 37.3934 64.8523 36.8626 64.8523C36.3317 64.8523 35.9014 65.5798 35.9014 66.4772C35.9014 67.3746 36.3317 68.1021 36.8626 68.1021Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M22.3022 1.89771V13.3051H30.4838V8.83937H34.4771C34.4771 8.83937 38.4379 8.88863 38.4379 13.2403V29.0746H46.7018V12.2227C46.7018 12.2227 46.3868 1.99039 36.3463 1.89771"
                  fill="#A7AAAA"
                />
                <path
                  d="M22.3022 21.2593V46.9324H37.6394C37.6394 46.9324 46.6668 47.193 46.6668 37.3334H38.4437C38.4437 37.3334 38.5734 39.7458 35.7863 40.438H30.4242V21.2593H22.3022Z"
                  fill="#A7AAAA"
                />
                <path
                  d="M30.4241 29.0767H52.4878V25.0102C52.4878 25.0102 52.0801 21.3754 49.9178 21.2613H46.7017V13.2696H49.3624C50.7719 13.2643 52.1718 13.5015 53.5008 13.9709C55.9443 14.8453 58.8766 16.791 58.8766 21.1005V37.3269H30.4229L30.4241 29.0767Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M38.4351 13.3071H22.2314C22.2314 13.3071 18.0696 12.5092 18.2433 8.98779H16.8744C16.8744 8.98779 17.4578 19.3322 11.7158 20.2993V21.2832H38.4351V13.3071Z"
                  fill="#3E8FB3"
                />
                <path
                  d="M22.302 36.9975H18.618C18.618 36.9975 18.3192 38.7008 20.2805 39.9142C20.2805 39.9142 13.6959 39.5661 12.4249 46.2731H11.7891V29.0901H22.302V36.9975Z"
                  fill="#3E8FB3"
                />
              </svg>
            </a>

            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-6 space-x-reverse text-sm font-semibold">
              {[
                { to: "/", label: "الرئيسية" },
                { to: "/services", label: "خدماتنا" },
                { to: "/about", label: "عن ديار" },
                { to: "/start", label: "كيف ابدا" },
                { to: "/packages", label: "الباقات" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `text-md font-bold px-2 pb-1 border-b-[4px] transition-all duration-300 ease-in-out pb-5 ${
                        isActive
                          ? "text-[#1b9dbb] border-[#1b9dbb]"
                          : "text-gray-700 border-transparent hover:text-[#1b9dbb] hover:border-[#1b9dbb]"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>{" "}
          <ul className="hidden md:flex space-x-6 space-x-reverse text-sm font-semibold flex-1 min-w-[100px]">
            <li>
              <a href="#" className="text-[#1b9dbb]">
                اتصل بنا
              </a>
            </li>{" "}
          </ul>{" "}
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-2xl text-[#1b9dbb]"
          >
            <FaBars />
          </button>
        </div>

        {/* Mobile Side Menu */}
        <div
          className={`fixed inset-y-0 right-0 w-64 bg-white shadow-lg z-50 transform ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } transition-transform duration-300 ease-in-out md:hidden`}
        >
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h2 className="font-bold text-lg text-[#1b9dbb]">القائمة</h2>
            <button
              onClick={toggleMobileMenu}
              className="text-xl text-gray-600"
            >
              <FaTimes />
            </button>
          </div>
          <ul className="flex flex-col px-4 py-2 space-y-3 text-sm font-semibold text-right">
            {[
              { to: "/", label: "الرئيسية" },
              { to: "/services", label: "خدماتنا" },
              { to: "/about", label: "عن ديار" },
              { to: "/start", label: "كيف ابدا" },
              { to: "/packages", label: "الباقات" },
              { to: "/contact", label: "اتصل بنا" },
            ].map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={toggleMobileMenu}
                  className={({ isActive }) =>
                    `block transition-all duration-200 ${
                      isActive
                        ? "text-[#1b9dbb] font-bold"
                        : "text-gray-700 hover:text-[#1b9dbb]"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default HeaderAndNav;
