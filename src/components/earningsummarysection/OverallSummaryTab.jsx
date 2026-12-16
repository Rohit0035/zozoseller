import React from "react";
import EarningsSummaryTable from "./EarningsSummaryTable";
import EarningsSummaryGraph from "./EarningsSummaryGraph";
import FeesCostsBreakdown from "./FeesCostsBreakdown";

const OverallSummaryTab = ({ data, view }) => (
  <div className="row g-3">
    <div className="col-lg-6">
      {view === "table"
        ? <EarningsSummaryTable rows={data.rows} />
        : <EarningsSummaryGraph data={[1200, 1800, 1450, 2300, 1950, 2800, 3175]} />}
    </div>
    <div className="col-lg-6"><FeesCostsBreakdown fees={data.fees} /></div>
  </div>
);

export default OverallSummaryTab;