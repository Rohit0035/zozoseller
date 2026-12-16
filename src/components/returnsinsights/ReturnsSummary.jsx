
import React from "react";
import ReturnsTable from "./ReturnsTable";

const ReturnsSummary = ({ data }) => {
    return (
        <div>
            <ReturnsTable data={data} />
        </div>
    );
};

export default ReturnsSummary;
