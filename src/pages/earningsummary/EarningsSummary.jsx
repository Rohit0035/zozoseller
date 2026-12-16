import React, { useMemo, useState } from "react";
import { Nav, NavItem, NavLink, Alert, Button } from "reactstrap";
import { FiChevronLeft, FiPlay } from "react-icons/fi";
import OverallSummaryTab from "../../components/earningsummarysection/OverallSummaryTab";
import VerticalSummaryTab from "../../components/earningsummarysection/VerticalSummaryTab";
import BrandSummaryTab from "../../components/earningsummarysection/BrandSummaryTab";
import SkuSummaryTab from "../../components/earningsummarysection/SkuSummaryTab";
import EarningsSummaryFilters from "../../components/earningsummarysection/EarningsSummaryFilters";
import { earningsSummaryData, formatRupees } from "../../data/earningsSummaryData";
import { Link } from "react-router-dom";




const EarningsSummary = () => {
    const [activeTab, setActiveTab] = useState("overall");
    const [view, setView] = useState("table");
    const [month, setMonth] = useState("nov-2026");

    const currentData = earningsSummaryData[activeTab];

    const handleDownload = () => {
        const rows = currentData.rows.map((row) => ({
            Particulars: row.label,
            Units: row.units || "",
            Amount: row.amount,
            "Change from last month": row.change || ""
        }));
        const headers = Object.keys(rows[0] || {});
        const csv = [
            headers.join(","),
            ...rows.map((row) => headers.map((header) => `"${String(row[header] ?? "").replace(/"/g, '""')}"`).join(","))
        ].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `earnings-summary-${activeTab}-${month}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const tabComponents = {
        overall: OverallSummaryTab,
        vertical: VerticalSummaryTab,
        brand: BrandSummaryTab,
        sku: SkuSummaryTab
    };
    const ActiveTabComponent = tabComponents[activeTab];

    const [vertical, setVertical] = useState("");
    const [brand, setBrand] = useState("");
    const [sku, setSku] = useState("");
    const [search, setSearch] = useState("");

    return (
        <div className="">
            <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-2 flex-wrap gap-2">
                <div className="d-flex align-items-center gap-2">
                    <Link to="/payments-overview" color="light" size="sm" className="border px-2"><FiChevronLeft size={18} /></Link>
                    <h5 className="mb-0 fw-semibold">Earnings Summary</h5>
                </div>
                <Button color="primary" size="sm" className="border text-white"><FiPlay size={12} className="me-2" />Learn how to use Earnings Summary</Button>
            </div>

            <Nav tabs className="small gap-1 mb-3">
                {[
                    { id: "overall", label: "Overall Summary" },
                    { id: "vertical", label: "Vertical" },
                    { id: "brand", label: "Brand" },
                    { id: "sku", label: "SKU" }
                ].map((tab) => (
                    <NavItem key={tab.id}>
                        <NavLink
                            href="#"
                            active={activeTab === tab.id}
                            onClick={(e) => { e.preventDefault(); setActiveTab(tab.id); }}
                            className={`rounded-0 px-3 py-2 small ${activeTab === tab.id ? "border-bottom text-primary" : "text-dark"}`}
                            style={{ background: "transparent" }}
                        >
                            {tab.label}
                        </NavLink>
                    </NavItem>
                ))}
            </Nav>

            <EarningsSummaryFilters
                activeTab={activeTab}
                month={month}
                setMonth={setMonth}
                view={view}
                setView={setView}
                onDownload={handleDownload}
                vertical={vertical}
                setVertical={setVertical}
                brand={brand}
                setBrand={setBrand}
                sku={sku}
                setSku={setSku}
                search={search}
                setSearch={setSearch}
            />

            <Alert color="primary" className="d-flex align-items-center py-2 mb-3 small">
                <span className="badge rounded-circle bg-primary me-2">i</span>
                Do not compare the values shown below with values on Earn More dashboard. They are calculated differently, suited to the objectives of respective dashboard.
            </Alert>

            <ActiveTabComponent data={currentData} view={view} />

            <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 text-secondary">
                <small>{currentData.label} · {month.replace("-", " ").toUpperCase()}</small>
                <small>Net Earnings: <strong className="text-dark">{formatRupees(currentData.rows.find((row) => row.id === "net")?.amount || 0)}</strong></small>
            </div>
        </div>
    );
};

export default EarningsSummary;
