import React from "react";
import EarningsSummaryTable from "./EarningsSummaryTable";
import EarningsSummaryGraph from "./EarningsSummaryGraph";
import FeesCostsBreakdown from "./FeesCostsBreakdown";

const SkuSummaryTab = ({ data, view }) => (
  <div className="row g-3">
    <div className="col-lg-6">
      {view === "table" ? <EarningsSummaryTable rows={data.rows} /> : <EarningsSummaryGraph data={[1100, 1450, 1250, 1800, 2100, 2900, 3770]} />}
    </div>
    <div className="col-lg-6"><FeesCostsBreakdown fees={data.fees} /></div>
  </div>
);

export default SkuSummaryTab;
