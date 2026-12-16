
import React, { useState, useMemo } from "react";
import {
    Nav,
    NavItem,
    NavLink,
    Input,
    Button,
    UncontrolledTooltip,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FaCheck,
    FaInfoCircle,
    FaQuestionCircle,
} from "react-icons/fa";

import ProImg from "../../assets/images/seller/pro-1.jpg";
import { Link } from "react-router-dom";
import ReasonSidebar from "./ReasonSidebar";

// --------------------------------------------------
// Tabs
// --------------------------------------------------

const tabs = [
    { label: "Product", key: "product" },
    { label: "Category", key: "category" },
    { label: "Brand", key: "brand" },
    { label: "Vertical", key: "vertical" },
];

// --------------------------------------------------
// Filter Tooltip Information
// --------------------------------------------------

const filterInfo = {
    All: "Displays all products available in the selected section, regardless of their performance status.",

    New: "Displays newly added or recently listed products.",

    "Top Performing":
        "Displays products generating strong order volumes and showing good sales performance during the selected period.",

    "Slow Selling":
        "Displays products receiving fewer orders compared with their expected or historical sales performance.",

    "Non Selling":
        "Displays products that have not received any orders during the selected period.",

    Others:
        "Displays products that have sold at least one unit in the last 30 days but are neither top-selling nor slow-selling.",

    "Warned Listings":
        "Displays listings that have received a warning and may require seller attention or corrective action.",

    "Penalised Listings":
        "Displays listings that have received a penalty due to policy violations or other listing-related issues.",
};

// --------------------------------------------------
// Product Dummy Data
// --------------------------------------------------

const productData = [
    {
        id: 1,
        name: "ZIPRAVEL Urban Pro Laptop Backpack",
        sku: "ZRBPS326002A",
        image: ProImg,

        allOrders: 10,
        allOrdersAmount: 1767,

        cancellations: 0,
        cancellationsAmount: 0,
        cancellationPercentage: 0,

        rto: 1,
        rtoAmount: 1767,
        rtoPercentage: 100,

        status: "Top Performing",
    },
    {
        id: 2,
        name: "ZIPRAVEL Urban Tech Backpack Waterproof",
        sku: "ZRBPS326005A",
        image: ProImg,

        allOrders: 4,
        allOrdersAmount: 4130,

        cancellations: 1,
        cancellationsAmount: 1001,
        cancellationPercentage: 25,

        rto: 0,
        rtoAmount: 0,
        rtoPercentage: 0,

        status: "New",
    },
    {
        id: 3,
        name: "ZIPRAVEL Urban Sport Backpack",
        sku: "ZRBPS326006A",
        image: ProImg,

        allOrders: 1,
        allOrdersAmount: 1033,

        cancellations: 1,
        cancellationsAmount: 1033,
        cancellationPercentage: 100,

        rto: 0,
        rtoAmount: 0,
        rtoPercentage: 0,

        status: "Slow Selling",
    },
    {
        id: 4,
        name: "ZIPRAVEL Flex Pro Duffle Bag Gym Duffel Bag",
        sku: "ZRGSB326004C",
        image: ProImg,

        allOrders: 6,
        allOrdersAmount: 2403,

        cancellations: 2,
        cancellationsAmount: 805,
        cancellationPercentage: 33.3,

        rto: 0,
        rtoAmount: 0,
        rtoPercentage: 0,

        status: "Top Performing",
    },
    {
        id: 5,
        name: "ZIPRAVEL Black & Lime Green Gym and Travel Duffel",
        sku: "ZRGSB326006B",
        image: ProImg,

        allOrders: 3,
        allOrdersAmount: 1704,

        cancellations: 1,
        cancellationsAmount: 598,
        cancellationPercentage: 33.3,

        rto: 0,
        rtoAmount: 0,
        rtoPercentage: 0,

        status: "Others",
    },
    {
        id: 6,
        name: "ZIPRAVEL ZRTBS326003A Duffel Without Wheels",
        sku: "ZRTBS326003C_Black",
        image: ProImg,

        allOrders: 3,
        allOrdersAmount: 1336,

        cancellations: 0,
        cancellationsAmount: 0,
        cancellationPercentage: 0,

        rto: 1,
        rtoAmount: 439,
        rtoPercentage: 33.3,

        status: "Non Selling",
    },
];

// --------------------------------------------------
// Filters
// --------------------------------------------------

const filters = {
    product: [
        "All",
        "New",
        "Top Performing",
        "Slow Selling",
        "Non Selling",
        "Others",
        "Warned Listings",
        "Penalised Listings",
    ],

    category: [
        "All",
        "New",
        "Top Performing",
        "Slow Selling",
        "Non Selling",
        "Others",
    ],

    brand: [
        "All",
        "New",
        "Top Performing",
        "Slow Selling",
        "Non Selling",
        "Others",
    ],

    vertical: [
        "All",
        "New",
        "Top Performing",
        "Slow Selling",
        "Non Selling",
        "Others",
    ],
};

// --------------------------------------------------
// Table Data
// --------------------------------------------------

const sampleData = {
    product: productData,
    category: [],
    brand: [],
    vertical: [],
};

// --------------------------------------------------
// Component
// --------------------------------------------------

const ProductPerformance = ({ onSeeReasons }) => {
    const [activeTab, setActiveTab] = useState("product");

    const [activeFilters, setActiveFilters] = useState({
        product: "All",
        category: "All",
        brand: "All",
        vertical: "All",
    });

    const [search, setSearch] = useState("");
    const [tableData] = useState(sampleData);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // --------------------------------------------------
    // Helpers
    // --------------------------------------------------

    const formatRupees = (amount) => {
        return `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;
    };

    const formatPercentage = (value) => {
        if (value === null || value === undefined || value === "") {
            return "--";
        }

        return `${Number(value)
            .toFixed(1)
            .replace(/\.0$/, "")}%`;
    };

    // --------------------------------------------------
    // Filter Change
    // --------------------------------------------------

    const handleFilterChange = (filter) => {
        setActiveFilters((prev) => ({
            ...prev,
            [activeTab]: filter,
        }));
    };

    // --------------------------------------------------
    // Search and Filter Data
    // --------------------------------------------------

    const currentData = useMemo(() => {
        return (tableData[activeTab] || []).filter((item) => {
            if (activeTab === "product" && search.trim()) {
                const searchText = search.toLowerCase();

                const matchesSearch =
                    item.name?.toLowerCase().includes(searchText) ||
                    item.sku?.toLowerCase().includes(searchText);

                if (!matchesSearch) return false;
            }

            const selectedFilter = activeFilters[activeTab];

            if (
                selectedFilter !== "All" &&
                item.status !== selectedFilter
            ) {
                return false;
            }

            return true;
        });
    }, [tableData, activeTab, search, activeFilters]);

    // --------------------------------------------------
    // Table Heading Tooltip
    // --------------------------------------------------

    const columnHeading = (label, tooltip) => {
        const tooltipId = `performance-heading-${label
            .replace(/\W/g, "-")
            .toLowerCase()}`;

        return (
            <div className="d-inline-flex align-items-center gap-1">
                <span>{label}</span>

                {tooltip && (
                    <>
                        <FaInfoCircle
                            id={tooltipId}
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                            size={12}
                        />

                        <UncontrolledTooltip
                            placement="top"
                            target={tooltipId}
                            trigger="hover"
                            style={{
                                fontSize: "12px",
                                maxWidth: "280px",
                                lineHeight: "1.5",
                            }}
                        >
                            {tooltip}
                        </UncontrolledTooltip>
                    </>
                )}
            </div>
        );
    };

    // --------------------------------------------------
    // Filter Tag with Individual Tooltip
    // --------------------------------------------------

    const renderFilterTag = (filter) => {
        const isActive = activeFilters[activeTab] === filter;

        const tooltipId = `performance-filter-${activeTab}-${filter
            .replace(/\W/g, "-")
            .toLowerCase()}`;

        return (
            <React.Fragment key={filter}>
                <Button
                    id={tooltipId}
                    color={isActive ? "light" : "white"}
                    outline={!isActive}
                    size="sm"
                    onClick={() => handleFilterChange(filter)}
                    className={`rounded-pill px-3 py-1 ${
                        isActive
                            ? "text-primary border-primary"
                            : "text-dark border"
                    }`}
                    style={{
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                    }}
                >
                    {isActive && (
                        <FaCheck className="me-2" />
                    )}

                    {filter}
                </Button>

                <UncontrolledTooltip
                    placement="top"
                    target={tooltipId}
                    trigger="hover"
                    style={{
                        fontSize: "12px",
                        maxWidth: "280px",
                        lineHeight: "1.5",
                        textAlign: "left",
                    }}
                >
                    {filterInfo[filter] ||
                        `Displays ${filter.toLowerCase()} products.`}
                </UncontrolledTooltip>
            </React.Fragment>
        );
    };

    // --------------------------------------------------
    // Sidebar
    // --------------------------------------------------

    const toggleSidebar = (row) => {
        if (row && onSeeReasons) {
            onSeeReasons(row);
        }

        setSidebarOpen((prev) => !prev);
    };

    // --------------------------------------------------
    // Table Columns
    // --------------------------------------------------

    const columns = useMemo(
        () => [
            // Product
            {
                name: columnHeading(
                    activeTab.charAt(0).toUpperCase() +
                        activeTab.slice(1),
                    null
                ),
                selector: (row) => row.name,
                sortable: true,
                grow: 2,
                minWidth: "290px",

                cell: (row) => (
                    <Link
                        to="https://www.zozokart.com/"
                        className="text-decoration-none"
                    >
                        <div className="d-flex align-items-center gap-3 py-2">
                            <img
                                src={row.image || ProImg}
                                alt={row.name || "Product"}
                                className="rounded border"
                                style={{
                                    width: "48px",
                                    height: "48px",
                                    minWidth: "48px",
                                    objectFit: "cover",
                                }}
                            />

                            <div className="d-flex flex-column">
                                <span className="fw-medium text-primary text-wrap">
                                    {row.name || "-"}
                                </span>

                                {row.sku && (
                                    <small className="text-secondary">
                                        SKU ID: {row.sku}
                                    </small>
                                )}
                            </div>
                        </div>
                    </Link>
                ),
            },

            // All Orders
            {
                name: columnHeading(
                    "All Orders",
                    "Total number of orders received for this product during the selected period, including the corresponding order value."
                ),
                selector: (row) => Number(row.allOrders || 0),
                sortable: true,
                center: true,
                minWidth: "120px",

                cell: (row) => (
                    <div className="d-flex flex-column align-items-center">
                        <span>{row.allOrders || 0} units</span>
                        <small className="text-secondary">
                            {formatRupees(row.allOrdersAmount)}
                        </small>
                    </div>
                ),
            },

            // Cancellations Pre Dispatch
            {
                name: columnHeading(
                    "Cancellations (Pre Dispatch)",
                    "Number of orders cancelled before dispatch, along with their corresponding order value."
                ),
                selector: (row) => Number(row.cancellations || 0),
                sortable: true,
                center: true,
                minWidth: "155px",

                cell: (row) => (
                    <div className="d-flex flex-column align-items-center">
                        <span>{row.cancellations || 0} units</span>
                        <small className="text-secondary">
                            {formatRupees(row.cancellationsAmount)}
                        </small>
                    </div>
                ),
            },

            // Cancellation Percentage
            {
                name: columnHeading(
                    "Cancellations (Pre Dispatch) %",
                    "Percentage of orders cancelled before dispatch, calculated against the total number of orders."
                ),
                selector: (row) =>
                    Number(row.cancellationPercentage || 0),
                sortable: true,
                center: true,
                minWidth: "150px",

                cell: (row) => (
                    <span>
                        {formatPercentage(row.cancellationPercentage)}
                    </span>
                ),
            },

            // Logistics Returns RTO
            {
                name: columnHeading(
                    "Logistics Returns (RTO)",
                    "Number of orders returned to origin (RTO) during delivery, along with their corresponding order value."
                ),
                selector: (row) => Number(row.rto || 0),
                sortable: true,
                center: true,
                minWidth: "145px",

                cell: (row) => (
                    <div className="d-flex flex-column align-items-center">
                        <span>{row.rto || 0} units</span>
                        <small className="text-secondary">
                            {formatRupees(row.rtoAmount)}
                        </small>
                    </div>
                ),
            },

            // Logistics Returns Percentage
            {
                name: columnHeading(
                    "Logistics Returns (RTO) %",
                    "Percentage of logistics returns (RTO) calculated against the total number of orders."
                ),
                selector: (row) => Number(row.rtoPercentage || 0),
                sortable: true,
                center: true,
                minWidth: "145px",

                cell: (row) => (
                    <span>
                        {formatPercentage(row.rtoPercentage)}
                    </span>
                ),
            },

            // Actions
            {
                name: columnHeading(
                    "Actions",
                    "View additional information about cancellation and logistics return reasons."
                ),
                center: true,
                minWidth: "130px",

                cell: (row) => (
                    <Button
                        color="link"
                        size="sm"
                        className="text-primary text-decoration-none px-2"
                        onClick={() => toggleSidebar(row)}
                    >
                        See Reasons
                    </Button>
                ),
            },
        ],
        [activeTab, onSeeReasons]
    );

    // --------------------------------------------------
    // Custom DataTable Styles
    // --------------------------------------------------

    const customStyles = {
        table: {
            style: {
                border: "1px solid #dee2e6",
            },
        },

        headRow: {
            style: {
                backgroundColor: "#f1f1f1",
                borderBottom: "1px solid #dee2e6",
                minHeight: "48px",
            },
        },

        headCells: {
            style: {
                color: "#65758b",
                fontSize: "12px",
                fontWeight: "500",
                padding: "10px",
            },
        },

        rows: {
            style: {
                minHeight: "65px",
                borderBottom: "1px solid #dee2e6",
                fontSize: "12px",
            },

            highlightOnHoverStyle: {
                backgroundColor: "#f8f9fa",
                cursor: "pointer",
            },
        },

        cells: {
            style: {
                padding: "8px 10px",
            },
        },

        pagination: {
            style: {
                borderTop: "1px solid #dee2e6",
                fontSize: "12px",
            },
        },
    };

    // --------------------------------------------------
    // Return JSX
    // --------------------------------------------------

    return (
        <>
            <div className="container-fluid px-2 my-4">

                {/* Main Tabs */}
                <Nav tabs className="mb-3 small">
                    {tabs.map((tab) => (
                        <NavItem key={tab.key}>
                            <NavLink
                                href="#"
                                active={activeTab === tab.key}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setActiveTab(tab.key);
                                    setSearch("");
                                }}
                                className={`px-3 py-3 ${
                                    activeTab === tab.key
                                        ? "active text-primary fw-medium"
                                        : "text-dark"
                                }`}
                            >
                                {tab.label}
                            </NavLink>
                        </NavItem>
                    ))}
                </Nav>

                {/* Filters and Search */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom pb-3 mb-3">

                    {/* Filter Tags */}
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {filters[activeTab].map((filter) =>
                            renderFilterTag(filter)
                        )}
                    </div>

                    {/* Product Search */}
                    {activeTab === "product" && (
                        <div style={{ width: "250px", maxWidth: "100%" }}>
                            <Input
                                type="search"
                                bsSize="sm"
                                placeholder="Search Product Title/SKU ID"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                aria-label="Search product title or SKU ID"
                            />
                        </div>
                    )}
                </div>

                {/* React Data Table */}
                <DataTable
                    columns={columns}
                    data={currentData}
                    customStyles={customStyles}
                    pagination
                    paginationPerPage={20}
                    paginationRowsPerPageOptions={[10, 20, 50, 100]}
                    highlightOnHover
                    responsive
                    striped={false}
                    persistTableHead
                    noDataComponent={
                        <div className="text-secondary py-4">
                            No data to display
                        </div>
                    }
                />

                {/* Help Button */}
                <div className="position-fixed bottom-0 end-0 m-3">
                    <Button
                        color="dark"
                        size="sm"
                        className="rounded-pill px-3 shadow"
                        onClick={() => alert("Help section")}
                    >
                        Help <FaQuestionCircle className="ms-1" />
                    </Button>
                </div>
            </div>

            {/* Reasons Sidebar */}
            <ReasonSidebar
                isOpen={sidebarOpen}
                toggle={() => setSidebarOpen(false)}
            />
        </>
    );
};

export default ProductPerformance;
