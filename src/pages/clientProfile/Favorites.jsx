import React from "react";
import StoreCard from "../../components/StoreCard/StoreCard";

function Favorites() {
  return (
    <div className=" p-2 md:p-6">
      {/* Using grid to adapt based on screen size */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-2 md:gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <StoreCard favorite />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
