
import React from "react";
import CancellationTable from "./CancellationTable";

const CancellationSummary = ({ data }) => {
    return (
        <div>
            <CancellationTable data={data} />
        </div>
    );
};

export default CancellationSummary;
