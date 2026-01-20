import React from "react";

import ClientInfoHeader from "./ClientInfoHeader";
import UpdateClientForm from "./UpdateClientForm";
import { useGetClientProfileQuery } from "../../features/client/clientStateApi";
import Loading from "../../components/loadingSpinner/Loading";

function EditClient() {
  const { data: profile = [], isLoading } = useGetClientProfileQuery();

  if (profile?.length === 0 && isLoading) {
    return <Loading />;
  }

  return (
    <div className=" min-h-screen md:px-5 lg:px-10">
      {/* Header Section */}
      <ClientInfoHeader data={profile?.data} />
      <UpdateClientForm data={profile?.data} />
    </div>
  );
}

export default EditClient;
