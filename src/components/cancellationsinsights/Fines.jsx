
import React, { useMemo, useState } from "react";
import {
    Card,
    CardBody,
    Input,
    Button,
    Badge,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FaSort,
    FaSearch,
    FaEye,
    FaDownload,
    FaFilter,
} from "react-icons/fa";

import SalesPeriodFine from "./fine/SalesPeriodFine"

const demoData = [
    {
        id: 1,
        fineId: "FIN-1001",
        shipmentId: "SHP-78201",
        orderId: "ORD-2026-1001",
        product: "Wireless Bluetooth Headphones",
        sku: "ZK-ELE-001",
        fineType: "Seller Cancellation",
        reason: "Order cancelled by seller after confirmation.",
        fineAmount: 250,
        fineDate: "2026-11-28",
        status: "Deducted",
    },
    {
        id: 2,
        fineId: "FIN-1002",
        shipmentId: "SHP-78205",
        orderId: "ORD-2026-1005",
        product: "Men Casual Cotton Shirt",
        sku: "ZK-FAS-002",
        fineType: "Late Dispatch",
        reason: "Shipment was not handed over within the dispatch timeline.",
        fineAmount: 150,
        fineDate: "2026-11-27",
        status: "Pending",
    },
    {
        id: 3,
        fineId: "FIN-1003",
        shipmentId: "SHP-78209",
        orderId: "ORD-2026-1009",
        product: "Kitchen Storage Container Set",
        sku: "ZK-HOM-003",
        fineType: "Packaging Issue",
        reason: "Product packaging did not meet shipping standards.",
        fineAmount: 100,
        fineDate: "2026-11-26",
        status: "Disputed",
    },
    {
        id: 4,
        fineId: "FIN-1004",
        shipmentId: "SHP-78212",
        orderId: "ORD-2026-1012",
        product: "Smart LED Table Lamp",
        sku: "ZK-ELE-004",
        fineType: "Incorrect Product",
        reason: "Product details did not match the listing.",
        fineAmount: 500,
        fineDate: "2026-11-25",
        status: "Deducted",
    },
    {
        id: 5,
        fineId: "FIN-1005",
        shipmentId: "SHP-78218",
        orderId: "ORD-2026-1018",
        product: "Women's Printed Kurti",
        sku: "ZK-FAS-005",
        fineType: "Seller Cancellation",
        reason: "Seller cancellation after order processing.",
        fineAmount: 250,
        fineDate: "2026-11-24",
        status: "Waived",
    },
    {
        id: 6,
        fineId: "FIN-1006",
        shipmentId: "SHP-78222",
        orderId: "ORD-2026-1022",
        product: "Stainless Steel Water Bottle",
        sku: "ZK-HOM-006",
        fineType: "Late Dispatch",
        reason: "Shipment dispatch was delayed beyond the expected timeline.",
        fineAmount: 150,
        fineDate: "2026-11-22",
        status: "Pending",
    },
    {
        id: 7,
        fineId: "FIN-1007",
        shipmentId: "SHP-78225",
        orderId: "ORD-2026-1025",
        product: "Mobile Phone Protective Case",
        sku: "ZK-ELE-007",
        fineType: "Incorrect Listing",
        reason: "Listing information was inconsistent with the product.",
        fineAmount: 300,
        fineDate: "2026-11-20",
        status: "Deducted",
    },
    {
        id: 8,
        fineId: "FIN-1008",
        shipmentId: "SHP-78230",
        orderId: "ORD-2026-1030",
        product: "Decorative Wall Clock",
        sku: "ZK-HOM-008",
        fineType: "Packaging Issue",
        reason: "Shipment packaging was reported as inadequate.",
        fineAmount: 100,
        fineDate: "2026-11-18",
        status: "Pending",
    },
];

const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

const getStatusColor = (status) => {
    switch (status) {
        case "Deducted":
            return "success";
        case "Pending":
            return "warning";
        case "Disputed":
            return "info";
        case "Waived":
            return "secondary";
        default:
            return "light";
    }
};

const Fines = () => {
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedFine, setSelectedFine] = useState(null);

    // Search and status filtering
    const filteredData = useMemo(() => {
        return demoData.filter((item) => {
            const search = searchText.toLowerCase().trim();

            const matchesSearch = [
                item.fineId,
                item.shipmentId,
                item.orderId,
                item.product,
                item.sku,
                item.fineType,
                item.reason,
                item.status,
                item.fineAmount,
            ].some((value) =>
                String(value).toLowerCase().includes(search)
            );

            const matchesStatus =
                statusFilter === "All" ||
                item.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [searchText, statusFilter]);

    // CSV Download
    const handleDownload = () => {
        const headers = [
            "Fine ID",
            "Shipment ID",
            "Order ID",
            "Product",
            "SKU",
            "Fine Type",
            "Reason",
            "Fine Amount",
            "Fine Date",
            "Status",
        ];

        const escapeCSV = (value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const rows = filteredData.map((item) => [
            item.fineId,
            item.shipmentId,
            item.orderId,
            item.product,
            item.sku,
            item.fineType,
            item.reason,
            item.fineAmount,
            item.fineDate,
            item.status,
        ]);

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) =>
                row.map(escapeCSV).join(",")
            ),
        ].join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ZOZO-KART-Fines.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    // Table Columns
    const columns = [
        {
            name: "Fine ID",
            selector: (row) => row.fineId,
            sortable: true,
            minWidth: "125px",
            cell: (row) => (
                <div>
                    <span className="fw-semibold text-primary">
                        {row.fineId}
                    </span>
                    <small className="d-block text-muted">
                        {formatDate(row.fineDate)}
                    </small>
                </div>
            ),
        },
        {
            name: "Shipment / Order",
            selector: (row) => row.shipmentId,
            sortable: true,
            minWidth: "165px",
            cell: (row) => (
                <div>
                    <span className="fw-semibold">{row.shipmentId}</span>
                    <small className="d-block text-muted">
                        {row.orderId}
                    </small>
                </div>
            ),
        },
        {
            name: "Product Details",
            selector: (row) => row.product,
            sortable: true,
            minWidth: "200px",
            cell: (row) => (
                <div>
                    <span className="fw-semibold">{row.product}</span>
                    <small className="d-block text-muted">
                        SKU: {row.sku}
                    </small>
                </div>
            ),
        },
        {
            name: "Fine Type",
            selector: (row) => row.fineType,
            sortable: true,
            minWidth: "155px",
        },
        {
            name: "Fine Amount",
            selector: (row) => row.fineAmount,
            sortable: true,
            right: true,
            minWidth: "125px",
            cell: (row) => (
                <span className="fw-semibold text-st">
                    {formatCurrency(row.fineAmount)}
                </span>
            ),
        },
        {
            name: "Fine Date",
            selector: (row) => row.fineDate,
            sortable: true,
            minWidth: "120px",
            cell: (row) => formatDate(row.fineDate),
        },
        {
            name: "Status",
            selector: (row) => row.status,
            sortable: true,
            minWidth: "110px",
            cell: (row) => (
                <Badge color={getStatusColor(row.status)} pill>
                    {row.status}
                </Badge>
            ),
        },
        {
            name: "Action",
            button: true,
            width: "85px",
            cell: (row) => (
                <Button
                    color="light"
                    size="sm"
                    className="border"
                    onClick={() => setSelectedFine(row)}
                    title="View details"
                >
                    <FaEye />
                </Button>
            ),
        },
    ];

    return (
        <>
            <Card className="border-0 shadow-sm">
                <CardBody>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                        <div className="">
                            <SalesPeriodFine
                                onApply={({ dateRange, period }) => {
                                    console.log("Selected period:", period);
                                    console.log("Start date:", dateRange.startDate);
                                    console.log("End date:", dateRange.endDate);
                                }}
                            />
                        </div>

                        <Button
                            color="primary"
                            outline
                            size="sm"
                            onClick={handleDownload}
                            disabled={!filteredData.length}
                            className="d-flex align-items-center gap-2"
                        >
                            <FaDownload />
                            Download CSV
                        </Button>
                    </div>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">

                        <div className="d-flex flex-wrap gap-2">
                            {[
                                "All",
                                "Pending",
                                "Deducted",
                                "Disputed",
                                "Waived",
                            ].map((status) => (
                                <Button
                                    key={status}
                                    size="sm"
                                    color={
                                        statusFilter === status
                                            ? "primary"
                                            : "dark"
                                    }
                                    outline={statusFilter !== status}
                                    onClick={() => setStatusFilter(status)}
                                >
                                    {status}
                                </Button>
                            ))}
                        </div>

                        <div style={{ width: "260px", maxWidth: "100%" }}>
                            <div className="position-relative">
                                <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
                                <Input
                                    type="search"
                                    placeholder="Search fines..."
                                    className="ps-5"
                                    value={searchText}
                                    onChange={(e) =>
                                        setSearchText(e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between mb-2">
                        <small className="text-muted">
                            Showing <strong>{filteredData.length}</strong> of{" "}
                            <strong>{demoData.length}</strong> records
                        </small>

                        {(searchText || statusFilter !== "All") && (
                            <Button
                                color="link"
                                size="sm"
                                className="p-0 text-decoration-none"
                                onClick={() => {
                                    setSearchText("");
                                    setStatusFilter("All");
                                }}
                            >
                                Clear filters
                            </Button>
                        )}
                    </div>

                    <DataTable
                        columns={columns}
                        data={filteredData}
                        keyField="id"
                        pagination
                        paginationPerPage={10}
                        paginationRowsPerPageOptions={[10, 20, 50]}
                        responsive
                        highlightOnHover
                        persistTableHead
                        sortIcon={<FaSort className="ms-1" />}
                        noDataComponent={
                            <div className="text-center py-5">
                                <h6 className="fw-semibold mb-1">
                                    No fines found
                                </h6>
                                <small className="text-muted">
                                    Try another search or filter.
                                </small>
                            </div>
                        }
                        customStyles={{
                            headCells: {
                                style: {
                                    fontWeight: "600",
                                    fontSize: "13px",
                                    backgroundColor: "#f8f9fa",
                                    color: "#495057",
                                    paddingTop: "14px",
                                    paddingBottom: "14px",
                                },
                            },
                            cells: {
                                style: {
                                    paddingTop: "12px",
                                    paddingBottom: "12px",
                                    fontSize: "13px",
                                },
                            },
                            rows: {
                                style: {
                                    minHeight: "65px",
                                },
                            },
                        }}
                    />
                </CardBody>
            </Card>

            {selectedFine && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.45)",
                        zIndex: 1055,
                    }}
                    onClick={() => setSelectedFine(null)}
                >
                    <div
                        className="modal-dialog modal-dialog-centered modal-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content border-0 shadow">

                            <div className="modal-header">
                                <div>
                                    <h5 className="modal-title fw-bold">
                                        Fine Details
                                    </h5>
                                    <small className="text-muted">
                                        {selectedFine.fineId}
                                    </small>
                                </div>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setSelectedFine(null)}
                                />
                            </div>

                            <div className="modal-body">
                                <div className="bg-light rounded-3 p-3 mb-3">
                                    <small className="text-muted">
                                        Fine Amount
                                    </small>
                                    <h3 className="fw-bold text-st mb-2">
                                        {formatCurrency(selectedFine.fineAmount)}
                                    </h3>
                                    <Badge
                                        color={getStatusColor(selectedFine.status)}
                                        pill
                                    >
                                        {selectedFine.status}
                                    </Badge>
                                </div>

                                <div className="row g-3">
                                    {[
                                        ["Shipment ID", selectedFine.shipmentId],
                                        ["Order ID", selectedFine.orderId],
                                        ["Product", selectedFine.product],
                                        ["SKU", selectedFine.sku],
                                        ["Fine Type", selectedFine.fineType],
                                        ["Fine Date", formatDate(selectedFine.fineDate)],
                                    ].map(([label, value]) => (
                                        <div className="col-md-6" key={label}>
                                            <small className="text-muted">
                                                {label}
                                            </small>
                                            <div className="fw-semibold">
                                                {value}
                                            </div>
                                        </div>
                                    ))}

                                    <div className="col-12">
                                        <small className="text-muted">
                                            Fine Reason
                                        </small>
                                        <div className="bg-light rounded p-3 mt-1">
                                            {selectedFine.reason}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <Button
                                    color="secondary"
                                    outline
                                    onClick={() => setSelectedFine(null)}
                                >
                                    Close
                                </Button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Fines;
