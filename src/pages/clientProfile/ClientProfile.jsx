import React, { useState } from "react";

import StoreInfo from "../ownerProfile/StoreInfo";

import ClientInfoHeader from "./ClientInfoHeader";
import PackageCards from "./PackageCards";
import Favorites from "./Favorites";
import { useGetClientProfileQuery } from "../../features/client/clientStateApi";
import Loading from "../../components/loadingSpinner/Loading";
const ClientProfile = () => {
  const [activeTab, setActiveTab] = useState(1);
  const { data: profile = [], isLoading } = useGetClientProfileQuery();

  if (profile?.length === 0 && isLoading) {
    return <Loading />;
  }

  const tabs = [
    { id: 1, label: "Subscriptions", content: <PackageCards /> },
    { id: 2, label: "Favorites", content: <Favorites /> },
  ];
  return (
    <div className=" min-h-screen md:px-5 lg:px-10">
      {/* Header Section */}
      <ClientInfoHeader data={profile?.data} />

      <div className="flex-col lg:flex-row flex  mb-20  w-full">
        {/* Store Information */}
        <StoreInfo data={profile?.data} />
        <div className="md:w-8/12  mt-8">
          {/* Tab List */}
          <div role="tablist" className="tabs tabs-lifted">
            {tabs.map((tab) => (
              <a
                key={tab.id}
                role="tab"
                className={`tab ${
                  activeTab === tab.id
                    ? "tab-active text-[rgb(2,128,123)] font-bold"
                    : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </a>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-4 w-full    bg-base-100">
            {tabs.find((tab) => tab.id === activeTab)?.content}
          </div>
        </div>
        {/* Map Section */}
      </div>

      {/* Trade License Section */}
    </div>
  );
};

export default ClientProfile;
