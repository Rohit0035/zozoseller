
import React from "react";

const ClaimsEmptyState = ({ activeTab }) => {
  return (
    <div className="text-center py-5">
      <div className="mb-3">
        <img
          src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
          alt="No claims"
          width="125"
        />
      </div>

      <h6 className="mb-0">
        {activeTab === "fbf"
          ? "No auto-processed claims available"
          : "No requests available"}
      </h6>
    </div>
  );
};

export default ClaimsEmptyState;
