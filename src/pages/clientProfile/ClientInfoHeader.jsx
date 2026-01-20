import React from "react";
import img from "../../assets/avatar-7.jpg (1).png";
import { Link } from "react-router-dom";
import ChangePassword from "../../components/auth/ChangePassword";
function ClientInfoHeader({ data }) {
  const path = window.location.pathname; // Get the full URL path
  const pathSegment = path.split("/").pop(); // Get the last segment (e.g., 'client-profile')

  return (
    <div className="flex items-center md:gap-10 py-4 text-center md:text-start justify-center flex-col md:flex-row">
      <img src={img} className="h-16 md:h-32 px-5" alt="" />
      <div className="md:w-3/5">
        <h3 className="md:text-2xl font-semibold mb-4">{data?.name}</h3>
        <p className="text-[#96A0B5] text-xs mb-4 md:text-lg max-w-3xl">
          Lorem ipsum dolor sit amet consectetur. Integer dignissim nibh ac et
          sed. Consequat eu tempus felis tincidunt integer ut fames. Tincidunt
          felis ut lorem sagittis in id aliquet risus. Hendrerit duis odio ac
          aliquet cursus urna. Tellus maecenas cursus lectus at viverra amet.
          Odio proin nunc consequat purus leo at. Laoreet scelerisque sem sed eu
          integer morbi. Quis tellus habitasse lobortis mattis mi pellentesque.
          Ultrices risus ultricies in cras lectus porttitor et nec. At metus
          suspendisse.
        </p>
      </div>
      <div className="md:w-1/5 flex items-center justify-center gap-x-4 gap-y-2 flex-wrap">
        <Link to={"/edit-client"}>
          {" "}
          <button
            className={` btn btn-sm ${
              pathSegment == "edit-client" ? " btn-success text-white" : ""
            }   `}
          >
            Edit Profile
          </button>
        </Link>

        <button
          className="btn btn-sm   "
          onClick={() => document.getElementById("ChangePassword").showModal()}
        >
          Change Password
        </button>

        <Link to={"/packages"}>
          <button
            className={` btn btn-sm ${
              pathSegment == "choosepac" ? " btn-success text-white" : ""
            }   `}
          >
            Choose Your package
          </button>
        </Link>
      </div>
      <ChangePassword />
    </div>
  );
}

export default ClientInfoHeader;
