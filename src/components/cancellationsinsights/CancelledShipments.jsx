
import React, { useState, useMemo } from "react";

import {
    Card,
    CardBody,
    Alert,
    Spinner,
    Badge,
    Row,
    Col,
    Input,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FaSort,
    FaBox,
} from "react-icons/fa";

import SalesPeriodShipment from "./shipments/SalesPeriodShipment";
import SelectFiltersShipments from "./shipments/SelectFiltersShipments";

// --------------------------------------------------
// ZOZO KART Dummy Cancelled Shipment Data
// --------------------------------------------------

const demoData = [
    {
        id: 1,
        shipmentId: "ZKSP100245891",
        orderItemId: "OD100245891-01",
        orderId: "ZK100245891",
        fines: 60,
        listing: "ZIPRAVEL Urban Pro Laptop Backpack",
        sku: "ZRBPS326002A",
        fsn: "FSN100245891",
        orderDate: "28 Nov 2026",
        cancellationDate: "30 Nov 2026",
        subReason: "Seller Cancelled",
    },
    {
        id: 2,
        shipmentId: "ZKSP100245892",
        orderItemId: "OD100245892-01",
        orderId: "ZK100245892",
        fines: 60,
        listing: "ZIPRAVEL Urban Tech Backpack",
        sku: "ZRBPS326005A",
        fsn: "FSN100245892",
        orderDate: "27 Nov 2026",
        cancellationDate: "29 Nov 2026",
        subReason: "Out of Stock",
    },
    {
        id: 3,
        shipmentId: "ZKSP100245893",
        orderItemId: "OD100245893-02",
        orderId: "ZK100245893",
        fines: 0,
        listing: "ZIPRAVEL Premium Travel Backpack",
        sku: "ZRBPS326008A",
        fsn: "FSN100245893",
        orderDate: "20 Aug 2026",
        cancellationDate: "22 Aug 2026",
        subReason: "Inventory Mismatch",
    },
    {
        id: 4,
        shipmentId: "ZKSP100245894",
        orderItemId: "OD100245894-01",
        orderId: "ZK100245894",
        fines: 60,
        listing: "ZIPRAVEL Office Laptop Bag",
        sku: "ZRBPS326010A",
        fsn: "FSN100245894",
        orderDate: "26 Nov 2026",
        cancellationDate: "28 Nov 2026",
        subReason: "Seller Cancelled",
    },
    {
        id: 5,
        shipmentId: "ZKSP100245895",
        orderItemId: "OD100245895-01",
        orderId: "ZK100245895",
        fines: 60,
        listing: "ZIPRAVEL Flex Pro Duffle Bag",
        sku: "ZRGSB326004C",
        fsn: "FSN100245895",
        orderDate: "25 Nov 2026",
        cancellationDate: "27 Nov 2026",
        subReason: "Unable to Process Order",
    },
    {
        id: 6,
        shipmentId: "ZKSP100245896",
        orderItemId: "OD100245896-01",
        orderId: "ZK100245896",
        fines: 60,
        listing: "ZIPRAVEL Gym and Travel Duffel",
        sku: "ZRGSB326006B",
        fsn: "FSN100245896",
        orderDate: "24 Nov 2026",
        cancellationDate: "26 Nov 2026",
        subReason: "Product Damaged",
    },
    {
        id: 7,
        shipmentId: "ZKSP100245897",
        orderItemId: "OD100245897-01",
        orderId: "ZK100245897",
        fines: 0,
        listing: "ZIPRAVEL Urban Sport Backpack",
        sku: "ZRBPS326006A",
        fsn: "FSN100245897",
        orderDate: "18 Aug 2026",
        cancellationDate: "21 Aug 2026",
        subReason: "Customer Request",
    },
];

// --------------------------------------------------
// Component
// --------------------------------------------------

const CancelledShipments = ({
    data = demoData,
    loading = false,
}) => {

    const [search, setSearch] = useState("");

    // --------------------------------------------------
    // Total Fine Calculation
    // --------------------------------------------------

    const totalFine = useMemo(() => {
        return data.reduce(
            (total, item) => total + Number(item.fines || 0),
            0
        );
    }, [data]);

    // --------------------------------------------------
    // Search and Filter Data
    // --------------------------------------------------

    const filteredData = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        if (!searchText) {
            return data;
        }

        return data.filter((item) => {
            const searchableValues = [
                item.shipmentId,
                item.orderItemId,
                item.orderId,
                item.listing,
                item.sku,
                item.fsn,
                item.subReason,
                item.orderDate,
                item.cancellationDate,
                item.fines,
            ];

            return searchableValues.some((value) =>
                String(value ?? "")
                    .toLowerCase()
                    .includes(searchText)
            );
        });
    }, [data, search]);

    // --------------------------------------------------
    // Table Columns
    // --------------------------------------------------

    const columns = [
        {
            name: "Shipment ID",
            selector: (row) => row.shipmentId,
            sortable: true,
            sortField: "shipmentId",
            minWidth: "145px",
        },
        {
            name: "Order Item ID",
            selector: (row) => row.orderItemId,
            sortable: true,
            sortField: "orderItemId",
            minWidth: "155px",
        },
        {
            name: "Order ID",
            selector: (row) => row.orderId,
            sortable: true,
            sortField: "orderId",
            minWidth: "135px",
        },
        {
            name: "Fines (₹)",
            selector: (row) => Number(row.fines || 0),
            sortable: true,
            sortField: "fines",
            center: true,
            minWidth: "100px",

            cell: (row) => (
                <span
                    className={
                        row.fines > 0
                            ? "text-st fw-medium"
                            : "text-success"
                    }
                >
                    ₹{Number(row.fines || 0).toLocaleString("en-IN")}
                </span>
            ),
        },
        {
            name: "Listing",
            selector: (row) => row.listing,
            sortable: true,
            sortField: "listing",
            grow: 2,
            minWidth: "220px",

            cell: (row) => (
                <div className="d-flex flex-column py-2">
                    <span className="text-primary fw-medium">
                        {row.listing}
                    </span>

                    <small className="text-muted">
                        SKU ID: {row.sku}
                    </small>
                </div>
            ),
        },
        {
            name: "FSN",
            selector: (row) => row.fsn,
            sortable: true,
            sortField: "fsn",
            minWidth: "130px",
        },
        {
            name: "Order Date",
            selector: (row) => row.orderDate,
            sortable: true,
            sortField: "orderDate",
            minWidth: "120px",
        },
        {
            name: "Cancellation Date",
            selector: (row) => row.cancellationDate,
            sortable: true,
            sortField: "cancellationDate",
            minWidth: "145px",
        },
        {
            name: "Sub Reason",
            selector: (row) => row.subReason,
            sortable: true,
            sortField: "subReason",
            minWidth: "170px",

            cell: (row) => (
                <Badge
                    color="light"
                    className="text-dark border fw-normal"
                >
                    {row.subReason}
                </Badge>
            ),
        },
    ];

    // --------------------------------------------------
    // Custom DataTable Styles
    // --------------------------------------------------

    const customStyles = {
        table: {
            style: {
                width: "100%",
            },
        },

        headRow: {
            style: {
                minHeight: "42px",
                backgroundColor: "#fff",
                borderBottom: "1px solid #eeeeee",
            },
        },

        headCells: {
            style: {
                fontWeight: "500",
                color: "#344054",
                paddingLeft: "10px",
                paddingRight: "10px",
                whiteSpace: "nowrap",
            },
        },

        rows: {
            style: {
                minHeight: "52px",
                color: "#344054",
            },
        },

        cells: {
            style: {
                paddingLeft: "10px",
                paddingRight: "10px",
            },
        },

        pagination: {
            style: {
                borderTop: "1px solid #eeeeee",
            },
        },
    };

    // --------------------------------------------------
    // Return JSX
    // --------------------------------------------------

    return (
        <>
            {/* Top Filters */}
            <Row className="mt-3 g-3">

                <Col md="6">
                    <SalesPeriodShipment />
                </Col>

                <Col md="6">
                    <SelectFiltersShipments />
                </Col>

            </Row>

            <Card className="border-0 shadow-none mt-2">

                <CardBody className="p-0">

                    {/* Cancellation Information */}

                    <Alert
                        color="light"
                        className="border bg-light rounded-0 mb-3 py-2 px-3"
                    >
                        <div className="d-flex flex-wrap align-items-center gap-2">

                            <strong>
                                # {data.length} shipments cancelled
                            </strong>

                            <span className="text-muted">|</span>

                            <span>
                                <FaBox className="text-st me-1" />

                                Fine of ₹60/shipment is applicable only
                                for shipments cancelled after 23rd Aug 2026.
                            </span>

                            <span className="ms-auto">
                                <small className="text-muted">
                                    Total fines:
                                </small>{" "}

                                <strong className="text-st">
                                    ₹{totalFine.toLocaleString("en-IN")}
                                </strong>
                            </span>

                        </div>
                    </Alert>

                    {/* Search and List Header */}

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">

                        <div>
                            <strong>Cancelled Shipments</strong>

                            <small className="text-muted ms-2">
                                ({filteredData.length} records)
                            </small>
                        </div>

                        <div style={{ width: "280px", maxWidth: "100%" }}>

                            <Input
                                type="search"
                                bsSize="sm"
                                placeholder="Search shipment, order ID, SKU..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                aria-label="Search cancelled shipments"
                            />

                        </div>

                    </div>

                    {/* Cancelled Shipments Table */}

                    <DataTable
                        columns={columns}
                        data={filteredData}
                        customStyles={customStyles}
                        progressPending={loading}
                        progressComponent={
                            <div className="py-4">
                                <Spinner size="sm" color="primary" />
                            </div>
                        }
                        pagination
                        paginationPerPage={10}
                        paginationRowsPerPageOptions={[10, 20, 50]}
                        responsive
                        persistTableHead
                        highlightOnHover
                        sortIcon={<FaSort />}
                        noDataComponent={
                            <div className="py-5 text-center text-muted">
                                {search
                                    ? "No matching cancelled shipments found"
                                    : "No cancelled shipments found"}
                            </div>
                        }
                    />

                </CardBody>

            </Card>
        </>
    );
};

export default CancelledShipments;
