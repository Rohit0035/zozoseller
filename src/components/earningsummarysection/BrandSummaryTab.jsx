import React from "react";
import EarningsSummaryTable from "./EarningsSummaryTable";
import EarningsSummaryGraph from "./EarningsSummaryGraph";
import FeesCostsBreakdown from "./FeesCostsBreakdown";

const BrandSummaryTab = ({ data, view }) => (
  <div className="row g-3">
    <div className="col-lg-6">
      {view === "table" ? <EarningsSummaryTable rows={data.rows} /> : <EarningsSummaryGraph data={[6500, 7200, 8100, 7900, 11200, 14500, 17800]} />}
    </div>
    <div className="col-lg-6"><FeesCostsBreakdown fees={data.fees} /></div>
  </div>
);

export default BrandSummaryTab;
