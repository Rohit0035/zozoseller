
import React, { useState } from "react";
import {
    Button,
    ButtonGroup,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
} from "reactstrap";

import Select from "react-select";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

const monthOptions = [
    { value: "nov-2026", label: "Nov 2026" },
    { value: "oct-2026", label: "Oct 2026" },
    { value: "sep-2026", label: "Sep 2026" },
];

const verticalOptions = [
    { value: "electronics", label: "Electronics" },
    { value: "fashion", label: "Fashion" },
    { value: "home", label: "Home & Kitchen" },
    { value: "beauty", label: "Beauty & Personal Care" },
];

const brandOptions = [
    { value: "zipravel", label: "ZIPRAVEL" },
    { value: "nike", label: "Nike" },
    { value: "puma", label: "Puma" },
    { value: "adidas", label: "Adidas" },
];

const skuOptions = [
    { value: "SKU-1001", label: "SKU-1001" },
    { value: "SKU-1002", label: "SKU-1002" },
    { value: "SKU-1003", label: "SKU-1003" },
    { value: "SKU-1004", label: "SKU-1004" },
];

const selectStyles = {
    control: (base) => ({
        ...base,
        minHeight: 34,
        fontSize: 12,
        borderColor: "#dee2e6",
        boxShadow: "none",
    }),
    valueContainer: (base) => ({
        ...base,
        padding: "0 8px",
    }),
    indicatorsContainer: (base) => ({
        ...base,
        height: 32,
    }),
    menu: (base) => ({
        ...base,
        zIndex: 9999,
        fontSize: 12,
    }),
};

const EarningsSummaryFilters = ({
    activeTab,
    month,
    setMonth,
    view,
    setView,
    onDownload,
    vertical,
    setVertical,
    brand,
    setBrand,
    sku,
    setSku,
    search,
    setSearch,
}) => {
    const [customOpen, setCustomOpen] = useState(false);
    const [startDate, setStartDate] = useState("2026-11-01");
    const [endDate, setEndDate] = useState("2026-11-30");

    // Exact IDs from Nav pills
    const showVertical = activeTab === "vertical";
    const showBrand = activeTab === "brand";
    const showSku = activeTab === "sku";

    const getSearchPlaceholder = () => {
        switch (activeTab) {
            case "vertical":
                return "Search Vertical";
            case "brand":
                return "Search Brand";
            case "sku":
                return "Search SKU";
            default:
                return "";
        }
    };

    return (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">

            <div className="d-flex flex-wrap align-items-center gap-2">

                {/* Month */}
                <div style={{ width: 145 }}>
                    <Select
                        options={monthOptions}
                        value={monthOptions.find((item) => item.value === month)}
                        onChange={(option) => setMonth(option?.value || "")}
                        isSearchable={false}
                        classNamePrefix="rs"
                        styles={selectStyles}
                    />
                </div>

                {/* Custom Dates */}
                <Dropdown
                    isOpen={customOpen}
                    toggle={() => setCustomOpen(!customOpen)}
                >
                    <DropdownToggle
                        caret
                        color="light"
                        size="sm"
                        className="border bg-white"
                    >
                        Custom Dates
                    </DropdownToggle>

                    <DropdownMenu end className="p-3" style={{ minWidth: 250 }}>
                        <label className="form-label">
                            <small>From</small>
                        </label>

                        <input
                            type="date"
                            className="form-control form-control-sm mb-2"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />

                        <label className="form-label">
                            <small>To</small>
                        </label>

                        <input
                            type="date"
                            className="form-control form-control-sm mb-3"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />

                        <Button
                            color="primary"
                            size="sm"
                            block
                            onClick={() => setCustomOpen(false)}
                        >
                            Apply Dates
                        </Button>
                    </DropdownMenu>
                </Dropdown>

                {/* Vertical Dropdown */}
                {showVertical && (
                    <div style={{ width: 165 }}>
                        <Select
                            placeholder="Select Vertical"
                            options={verticalOptions}
                            value={verticalOptions.find(
                                (item) => item.value === vertical
                            ) || null}
                            onChange={(option) => setVertical(option?.value || "")}
                            isClearable
                            isSearchable
                            classNamePrefix="rs"
                            styles={selectStyles}
                        />
                    </div>
                )}

                {/* Brand Dropdown */}
                {showBrand && (
                    <div style={{ width: 165 }}>
                        <Select
                            placeholder="Select Brand"
                            options={brandOptions}
                            value={brandOptions.find(
                                (item) => item.value === brand
                            ) || null}
                            onChange={(option) => setBrand(option?.value || "")}
                            isClearable
                            isSearchable
                            classNamePrefix="rs"
                            styles={selectStyles}
                        />
                    </div>
                )}

                {/* SKU Dropdown */}
                {showSku && (
                    <div style={{ width: 165 }}>
                        <Select
                            placeholder="Select SKU"
                            options={skuOptions}
                            value={skuOptions.find(
                                (item) => item.value === sku
                            ) || null}
                            onChange={(option) => setSku(option?.value || "")}
                            isClearable
                            isSearchable
                            classNamePrefix="rs"
                            styles={selectStyles}
                        />
                    </div>
                )}

                {/* Search - Vertical, Brand and SKU only */}
                {(showVertical || showBrand || showSku) && (
                    <div className="position-relative" style={{ width: 190 }}>
                        <FiSearch
                            size={15}
                            className="position-absolute text-secondary"
                            style={{
                                left: 10,
                                top: 10,
                                zIndex: 2,
                            }}
                        />

                        <input
                            type="text"
                            className="form-control form-control-sm ps-5"
                            placeholder={getSearchPlaceholder()}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                )}

                {/* Graph / Table */}
                <ButtonGroup size="sm">
                    <Button
                        color="light"
                        className={`border ${view === "graph"
                                ? "text-primary bg-primary-subtle"
                                : ""
                            }`}
                        onClick={() => setView("graph")}
                    >
                        Graph View
                    </Button>

                    <Button
                        color="light"
                        className={`border ${view === "table"
                                ? "text-primary bg-primary-subtle"
                                : ""
                            }`}
                        onClick={() => setView("table")}
                    >
                        Tabular View
                    </Button>
                </ButtonGroup>

            </div>

            {/* Download */}
            <Link
                to="/payment-report"
                className="border text-white btn btn-warning btn-sm"
            // onClick={onDownload}
            >
                ↓ Download Report
            </Link>

        </div>
    );
};

export default EarningsSummaryFilters;
