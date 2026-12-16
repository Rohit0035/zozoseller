import React, { useState } from "react";
import { Table } from "reactstrap";
import { FiChevronDown, FiChevronRight, FiInfo } from "react-icons/fi";
import { formatRupees } from "../../data/earningsSummaryData";

const EarningsSummaryTable = ({ rows = [] }) => {
  const [expanded, setExpanded] = useState(["returns", "fees", "taxes", "service", "marketplace"]);
  const toggle = (id) => setExpanded((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);

  const renderRows = (items, level = 0) => items.map((item) => (
    <React.Fragment key={item.id}>
      <tr style={{ background: item.bold ? "#fff" : "#fff" }}>
        <td className="py-2" style={{ paddingLeft: `${level * 18 + 8}px`, fontWeight: item.bold ? 600 : 400, whiteSpace: "nowrap" }}>
          {item.expandable && (
            <button type="button" className="btn btn-link p-0 me-1 text-secondary" onClick={() => toggle(item.id)} aria-label={`Toggle ${item.label}`}>
              {expanded.includes(item.id) ? <FiChevronDown size={13} /> : <FiChevronRight size={13} />}
            </button>
          )}
          {item.label}
          {item.info && <FiInfo className="ms-2 text-secondary" size={12} title="Total value of orders placed in the selected period." />}
          {item.settled && <span className="badge bg-success-subtle text-success ms-2 fw-normal">₹0 already settled</span>}
        </td>
        <td className="text-center py-2 text-secondary">{item.units || ""}</td>
        <td className={`text-end py-2 ${item.positive ? "text-success" : item.amount < 0 ? "text-danger" : ""}`} style={{ fontWeight: item.bold ? 600 : 400, whiteSpace: "nowrap" }}>
          {formatRupees(item.amount)}
        </td>
        <td className="text-end py-2" style={{ width: 105, whiteSpace: "nowrap" }}>
          {item.change && <small className={item.trend === "up" ? "text-success" : "text-danger"}>({item.change})</small>}
        </td>
      </tr>
      {item.children && expanded.includes(item.id) && renderRows(item.children, level + 1)}
    </React.Fragment>
  ));

  return (
    <div className="border rounded-1 bg-white">
      <Table responsive className="mb-0 align-middle small" size="sm">
        <thead>
          <tr className="text-secondary">
            <th className="fw-normal" style={{ minWidth: 235 }}></th>
            <th className="text-center fw-normal">Units (#)</th>
            <th className="text-end fw-normal">Amount (₹)</th>
            <th className="text-end fw-normal">from last month</th>
          </tr>
        </thead>
        <tbody>{renderRows(rows)}</tbody>
      </Table>
    </div>
  );
};

export default EarningsSummaryTable;