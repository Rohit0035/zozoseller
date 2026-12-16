import React from "react";
import EarningsSummaryTable from "./EarningsSummaryTable";
import EarningsSummaryGraph from "./EarningsSummaryGraph";
import FeesCostsBreakdown from "./FeesCostsBreakdown";

const VerticalSummaryTab = ({ data, view }) => (
  <div className="row g-3">
    <div className="col-lg-6">
      {view === "table" ? <EarningsSummaryTable rows={data.rows} /> : <EarningsSummaryGraph data={[4200, 5100, 4800, 6200, 7100, 8500, 11280]} />}
    </div>
    <div className="col-lg-6"><FeesCostsBreakdown fees={data.fees} /></div>
  </div>
);

export default VerticalSummaryTab;