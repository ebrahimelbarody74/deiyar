import React, { useState } from "react";
import PricingSection from "../../components/home/PerfectPlan";
import PageInfo from "../../components/pageInfo/PageInfo";
import StoreCard from "../../components/StoreCard/StoreCard";
import FilterDropdown from "../../components/stores/FilterDropdown";
import Loading from "../../components/loadingSpinner/Loading";
import { useGetStoresQuery } from "../../features/home/homeStateApi";
import LocationGoogle from "../ownerProfile/LocationGoogle";

function Stores() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [districts, setDistricts] = useState("");
  const [category, setCategory] = useState("");
  const { data: stores = [], isLoading } = useGetStoresQuery({
    search,
    country,
    city,
    districts,
    category,
  });

  if (stores?.length === 0 && isLoading) {
    return <Loading />;
  }

  return (
    <>
      <PageInfo
        title={"Find Your Favorite Stores and Start Shopping"}
        desc={
          "Choose a package that fits your shopping needs, then explore our wide selection of partner stores. From fashion to electronics, pick where you want to shop, apply your package, and enjoy exclusive discounts."
        }
      />
      <div className="relative px-2 md:py-0 lg:px-8 h-full">
        <div className="py-2 md:px-6">
          <div className="w-full flex align-center justify-between mb-3 md:mb-8">
            <h4 className="md:text-xl font-semibold">Our Store Partners</h4>
          </div>

          {/* Main layout */}
          <div className="flex flex-col md:flex-row gap-10">
            {/* Sidebar filter */}
            <div className="w-full md:w-3/12 md:sticky md:top-6 h-max">
              <FilterDropdown
                setCountry={setCountry}
                setCity={setCity}
                setDistricts={setDistricts}
                country={country}
                setSearch={setSearch}
                setCategory={setCategory}
                city={city}
                category={category}
                district={districts}
              />
            </div>
            <div className="w-full">
              {city && country ? (
                <>
                  {isLoading ? (
                    <Loading />
                  ) : (
                    <LocationGoogle data={stores?.data} isLoading={isLoading} filter/>
                  )}
                </>
              ) : (
                ""
              )}
              {/* Store cards */}
              {isLoading ? (
                <Loading />
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 m-5 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8 ">
                  {stores?.data?.map((store, index) => (
                    <StoreCard store={store} index={index} key={index} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <PricingSection />
    </>
  );
}

export default Stores;
