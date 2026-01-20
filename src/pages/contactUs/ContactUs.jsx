import React from "react";
import PageInfo from "../../components/pageInfo/PageInfo";

import { FaFacebookF, FaTwitter, FaWhatsapp, FaBell } from "react-icons/fa";
import PricingSection from "../../components/home/PerfectPlan";

const ContactUs = () => {
  return (
    <>
      {" "}
      <PageInfo title={"Contact us "} />
      <div className=" min-h-screen  md:px-4 lg:px-32">
        <div className=" min-h-screen md:p-6">
          {/* Contact Info Section */}
          <div className="bg-[#F5F5F5] rounded-lg shadow-md p-2 py-5 md:p-6 mb-10 md:py-20">
            <div className="flex flex-col md:flex-row justify-around md:items-center">
              {/* Email Section */}{" "}
              <div className="mb-5 md:mb-0">
                <h1 className="text-sm text-gray-600 font-medium mb-6 md:mb-2">
                  Contact Info
                </h1>
                <p className="text-md md:text-2xl  mb-4 ">
                  We are always happy to assist you
                </p>{" "}
                {/* Icons Section */}
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <a
                    href="#"
                    className="text-[#027B76] hover:text-blue-500 text-xl transition"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="#"
                    className="text-[#027B76] hover:text-blue-400 text-xl transition"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="text-[#027B76] hover:text-green-500 text-xl transition"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href="#"
                    className="text-[#027B76] hover:text-gray-700 text-xl transition"
                  >
                    <FaBell />
                  </a>
                </div>
              </div>
              <div className="hidden md:block text-center md:text-left">
                <h2 className="text-lg font-medium mb-6">Email Address</h2>
                <p className="font-semibold ">help@info.com</p>
                <p className="text-sm text-gray-500">
                  Assistance hours: <br />
                  Monday - Friday, 6 am to 8 pm EST
                </p>
              </div>
              {/* Phone Number Section */}
              <div className=" hidden md:block text-center md:text-left mt-4 md:mt-0">
                <h2 className="text-lg font-medium mb-6">Number</h2>
                <p className="font-semibold ">(808) 998-34256</p>
                <p className="text-sm text-gray-500">
                  Assistance hours: <br />
                  Monday - Friday, 6 am to 8 pm EST
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <div className=" md:hidden  md:text-left">
                <h2 className="text-lg font-medium mb-6">Email Address</h2>
                <p className="font-semibold ">help@info.com</p>
                <p className="text-sm text-gray-500">
                  Assistance hours: <br />
                  Monday - Friday, 6 am to 8 pm EST
                </p>
              </div>
              {/* Phone Number Section */}
              <div className="  md:hidden  md:text-left  md:mt-0">
                <h2 className="text-lg font-medium mb-6">Number</h2>
                <p className="font-semibold ">(808) 998-34256</p>
                <p className="text-sm text-gray-500">
                  Assistance hours: <br />
                  Monday - Friday, 6 am to 8 pm EST
                </p>
              </div>
            </div>
          </div>
          {/* Get in Touch Section */}
          <div className="bg-white rounded-lg shadow-md p-2 md:p-6">
            <h1 className="md:text-2xl font-semibold text-center mb-6">
              Get in Touch
            </h1>
            <p className="text-gray-600 text-xs md:text-xl max-w-2xl mx-auto text-center mb-8">
              Have any questions or need help? We're here to assist! Whether you
              have inquiries about our services, need support with your account,
              or just want to provide feedback, feel free to reach out. Our team
              is ready to assist you!
            </p>
            <div className="flex flex-col-reverse md:flex-row  items-start">
              {/* Contact Form */}
              <form className="flex-1 space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
                <button
                  type="submit"
                  className="bg-[#20B486] w-full text-white px-6 py-3 rounded-lg hover:bg-green-600"
                >
                  Send
                </button>
              </form>
              {/* Google Map */}
              <div className="flex-1 mt-6 md:mt-0 md:ml-8 w-full">
                <iframe
                  className="w-full h-64 rounded-lg"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093744!2d144.9537353153184!3d-37.81720997975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5773d8d0f39d0bd!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1632997208732!5m2!1sen!2sus"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PricingSection />
    </>
  );
};

export default ContactUs;
