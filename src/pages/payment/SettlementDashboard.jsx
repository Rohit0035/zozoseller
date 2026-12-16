
import React, { useMemo, useState } from "react";
import { Badge } from "reactstrap";
import { format, subDays, startOfDay, endOfDay } from "date-fns";

import SettlementHeader from "../../components/settlement/SettlementHeader";
import SettlementTabs from "../../components/settlement/SettlementTabs";
import SettlementServiceTabs from "../../components/settlement/SettlementServiceTabs";
import SettlementFilters from "../../components/settlement/SettlementFilters";
import SettlementTable from "../../components/settlement/SettlementTable";

import {
    settlementData,
    mainTabs,
    formatCurrency,
    getStatusColor,
} from "../../data/settlementData";

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const SettlementDashboard = () => {
    // MAIN TAB
    const [activeTab, setActiveTab] = useState("orders");

    // SERVICE TAB
    const [activeServiceTab, setActiveServiceTab] = useState("storage");

    // DATE RANGE
    const [dateRange, setDateRange] = useState([
        {
            startDate: subDays(new Date(), 30),
            endDate: new Date(),
            key: "selection",
        },
    ]);

    // SEARCH
    const [searchInput, setSearchInput] = useState("");
    const [submittedSearch, setSubmittedSearch] = useState("");

    // FILTER
    const [filterOpen, setFilterOpen] = useState(false);
    const [filterField, setFilterField] = useState(null);
    const [filterValue, setFilterValue] = useState("");
    const [appliedFilter, setAppliedFilter] = useState(null);

    // NOTICE
    const [showNotice, setShowNotice] = useState(true);

    const selectedStartDate = dateRange[0].startDate;
    const selectedEndDate = dateRange[0].endDate;

    // --------------------------------------------------
    // MAIN TAB CHANGE
    // --------------------------------------------------

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);

        setFilterField(null);
        setFilterValue("");
        setAppliedFilter(null);

        setSearchInput("");
        setSubmittedSearch("");

        if (tabId === "services") {
            setActiveServiceTab("storage");
        }
    };

    // --------------------------------------------------
    // SERVICE CATEGORY CHANGE
    // --------------------------------------------------

    const handleServiceChange = (serviceId) => {
        setActiveServiceTab(serviceId);

        setFilterField(null);
        setFilterValue("");
        setAppliedFilter(null);

        setSearchInput("");
        setSubmittedSearch("");
    };

    // --------------------------------------------------
    // SEARCH
    // --------------------------------------------------

    const handleSearch = () => {
        setSubmittedSearch(searchInput.trim());
    };

    // --------------------------------------------------
    // FILTER
    // --------------------------------------------------

    const handleApplyFilter = () => {
        if (!filterField || !filterValue.trim()) {
            return;
        }

        setAppliedFilter({
            field: filterField.value,
            value: filterValue.trim().toLowerCase(),
        });

        setFilterOpen(false);
    };

    const handleResetFilter = () => {
        setFilterField(null);
        setFilterValue("");
        setAppliedFilter(null);
    };

    // --------------------------------------------------
    // TAB TOTALS
    // --------------------------------------------------

    const tabTotals = useMemo(() => {
        const totals = {};

        mainTabs.forEach((tab) => {
            totals[tab.id] = settlementData
                .filter((item) => item.tab === tab.id)
                .reduce(
                    (sum, item) => sum + Number(item.netAmount || 0),
                    0
                );
        });

        return totals;
    }, []);

    // --------------------------------------------------
    // CURRENT TAB DATA
    // --------------------------------------------------

    const currentTabData = useMemo(() => {
        let result = settlementData.filter(
            (item) => item.tab === activeTab
        );

        // SERVICE CATEGORY FILTER
        if (activeTab === "services") {
            result = result.filter(
                (item) => item.serviceCategory === activeServiceTab
            );
        }

        return result;
    }, [activeTab, activeServiceTab]);

    // --------------------------------------------------
    // FILTERED DATA
    // --------------------------------------------------

    const filteredData = useMemo(() => {
        let result = [...currentTabData];

        // DATE FILTER
        result = result.filter((item) => {
            const itemDate = new Date(`${item.date}T00:00:00`);

            return (
                itemDate >= startOfDay(selectedStartDate) &&
                itemDate <= endOfDay(selectedEndDate)
            );
        });

        // SEARCH FILTER
        if (submittedSearch) {
            const search = submittedSearch.toLowerCase();

            result = result.filter((item) =>
                [
                    item.orderId,
                    item.orderItemId,
                    item.product,
                    item.sku,
                ].some((value) =>
                    String(value || "").toLowerCase().includes(search)
                )
            );
        }

        // APPLIED FILTER
        if (appliedFilter) {
            result = result.filter((item) => {
                const value = String(
                    item[appliedFilter.field] || ""
                ).toLowerCase();

                return value.includes(appliedFilter.value);
            });
        }

        return result;
    }, [
        currentTabData,
        selectedStartDate,
        selectedEndDate,
        submittedSearch,
        appliedFilter,
    ]);

    // --------------------------------------------------
    // TABLE COLUMNS
    // --------------------------------------------------

    const columns = useMemo(() => {
        const commonColumns = [
            {
                name: "Order ID",
                selector: (row) => row.orderId,
                sortable: true,
                minWidth: "150px",
            },
            {
                name: "Order Item ID",
                selector: (row) => row.orderItemId,
                sortable: true,
                minWidth: "140px",
            },
            {
                name: "Product",
                selector: (row) => row.product,
                sortable: true,
                minWidth: "200px",
                wrap: true,
            },
            {
                name: "SKU ID",
                selector: (row) => row.sku,
                sortable: true,
                minWidth: "120px",
            },
            {
                name: "Order Date",
                selector: (row) => row.date,
                sortable: true,
                minWidth: "120px",
            },
        ];

        const statusColumn = {
            name: "Status",
            selector: (row) => row.status,
            cell: (row) => (
                <Badge color={getStatusColor(row.status)}>
                    {row.status}
                </Badge>
            ),
            sortable: true,
        };

        const amountColumn = (name, selector, className = "") => ({
            name,
            selector,
            cell: (row) => (
                <strong className={className}>
                    {formatCurrency(selector(row))}
                </strong>
            ),
            sortable: true,
            right: true,
            minWidth: "130px",
        });

        // ORDERS
        if (activeTab === "orders") {
            return [
                ...commonColumns,
                {
                    name: "Transaction Type",
                    selector: (row) => row.transactionType,
                    sortable: true,
                    minWidth: "150px",
                },
                {
                    name: "Qty",
                    selector: (row) => row.quantity,
                    sortable: true,
                    width: "75px",
                    right: true,
                },
                amountColumn(
                    "Selling Price",
                    (row) => row.sellingPrice
                ),
                amountColumn(
                    "Customer Paid",
                    (row) => row.customerPaid
                ),
                amountColumn(
                    "Marketplace Fee",
                    (row) => row.marketplaceFee
                ),
                amountColumn(
                    "Shipping Fee",
                    (row) => row.shippingFee
                ),
                amountColumn(
                    "GST",
                    (row) => row.gst
                ),
                amountColumn(
                    "Refund",
                    (row) => row.refund
                ),
                amountColumn(
                    "Net Settlement",
                    (row) => row.netAmount,
                    "text-success"
                ),
                statusColumn,
            ];
        }

        // MP FEE REBATE
        if (activeTab === "rebate") {
            return [
                ...commonColumns,
                {
                    name: "Rebate Type",
                    selector: (row) => row.transactionType,
                    sortable: true,
                    minWidth: "190px",
                },
                amountColumn(
                    "Selling Price",
                    (row) => row.sellingPrice
                ),
                amountColumn(
                    "MP Fee Rebate",
                    (row) => row.rebateAmount,
                    "text-success"
                ),
                {
                    name: "Services Due Date",
                    selector: (row) => row.dueDate,
                    sortable: true,
                    minWidth: "140px",
                },
                statusColumn,
            ];
        }

        // SERVICES AND FINES
        if (activeTab === "services") {
            return [
                ...commonColumns,
                {
                    name: "Service / Fine Type",
                    selector: (row) => row.transactionType,
                    sortable: true,
                    minWidth: "190px",
                },
                {
                    name: "Service Amount",
                    selector: (row) =>
                        row.shippingFee + row.gst || Math.abs(row.netAmount),
                    cell: (row) =>
                        formatCurrency(
                            row.shippingFee + row.gst ||
                            Math.abs(row.netAmount)
                        ),
                    sortable: true,
                    right: true,
                    minWidth: "130px",
                },
                {
                    name: "Services Due Date",
                    selector: (row) => row.dueDate,
                    sortable: true,
                    minWidth: "140px",
                },
                amountColumn(
                    "Settlement Amount",
                    (row) => row.netAmount,
                    "text-danger"
                ),
                statusColumn,
            ];
        }

        // PROTECTION FUND
        if (activeTab === "protection") {
            return [
                ...commonColumns,
                {
                    name: "Transaction Type",
                    selector: (row) => row.transactionType,
                    sortable: true,
                    minWidth: "200px",
                },
                amountColumn(
                    "Selling Price",
                    (row) => row.sellingPrice
                ),
                amountColumn(
                    "Protection Fund Amount",
                    (row) => row.netAmount,
                    "text-success"
                ),
                {
                    name: "Services Due Date",
                    selector: (row) => row.dueDate,
                    sortable: true,
                    minWidth: "140px",
                },
                statusColumn,
            ];
        }

        // TAXATION
        return [
            ...commonColumns,
            {
                name: "Tax Type",
                selector: (row) => row.transactionType,
                sortable: true,
                minWidth: "150px",
            },
            amountColumn(
                "Taxable Amount",
                (row) => row.sellingPrice
            ),
            amountColumn(
                "Tax Amount",
                (row) => row.gst
            ),
            amountColumn(
                "Settlement Amount",
                (row) => row.netAmount,
                "text-danger"
            ),
            statusColumn,
        ];
    }, [activeTab]);

    // --------------------------------------------------
    // DOWNLOAD CSV
    // --------------------------------------------------

    const handleDownload = () => {
        const headers = [
            "Order ID",
            "Order Item ID",
            "Product",
            "SKU ID",
            "Order Date",
            "Due Date",
            "Transaction Type",
            "Quantity",
            "Selling Price",
            "Customer Paid",
            "Marketplace Fee",
            "Shipping Fee",
            "GST",
            "Refund",
            "Net Settlement",
            "Status",
        ];

        const rows = filteredData.map((item) => [
            item.orderId,
            item.orderItemId,
            item.product,
            item.sku,
            item.date,
            item.dueDate,
            item.transactionType,
            item.quantity,
            item.sellingPrice,
            item.customerPaid,
            item.marketplaceFee,
            item.shippingFee,
            item.gst,
            item.refund,
            item.netAmount,
            item.status,
        ]);

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) =>
                row
                    .map((value) =>
                        `"${String(value ?? "").replace(/"/g, '""')}"`
                    )
                    .join(",")
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `ZOZO-KART-${activeTab}-settlements-${format(
            new Date(),
            "yyyy-MM-dd"
        )}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (
        <>
            <SettlementHeader
                dateRange={dateRange}
                setDateRange={setDateRange}
                searchInput={searchInput}
                setSearchInput={setSearchInput}
                onSearch={handleSearch}
                onDownload={handleDownload}
            />

            <SettlementTabs
                activeTab={activeTab}
                onTabChange={handleTabChange}
                tabTotals={tabTotals}
            />

            {activeTab === "services" && (
                <SettlementServiceTabs
                    activeServiceTab={activeServiceTab}
                    onServiceChange={handleServiceChange}
                    settlementData={settlementData}
                />
            )}

            <SettlementFilters
                activeTab={activeTab}
                filterOpen={filterOpen}
                setFilterOpen={setFilterOpen}
                filterField={filterField}
                setFilterField={setFilterField}
                filterValue={filterValue}
                setFilterValue={setFilterValue}
                appliedFilter={appliedFilter}
                onApply={handleApplyFilter}
                onReset={handleResetFilter}
            />

            <SettlementTable
                columns={columns}
                data={filteredData}
                activeTab={activeTab}
                showNotice={showNotice}
                setShowNotice={setShowNotice}
            />
        </>
    );
};

export default SettlementDashboard;
