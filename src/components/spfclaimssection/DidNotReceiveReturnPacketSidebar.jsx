
import React, { useState, useMemo } from "react";

import DataTable from "react-data-table-component";

import {
    FiBox,
    FiX,
    FiSearch,
} from "react-icons/fi";

const DidNotReceiveReturnPacketSidebar = ({
    isOpen,
    toggle,
}) => {

    const [search, setSearch] = useState("");

    const returnPackets = [
        {
            id: 1,
            orderId: "OD428761902345",
            returnId: "RTN100245",
            product: "Samsung Galaxy M35 5G",
            quantity: 1,
            returnDate: "08 Dec 2026",
            expectedDate: "10 Dec 2026",
            courier: "Ekart Logistics",
            trackingId: "FMPC123456789",
            status: "Packet Not Received",
        },
        {
            id: 2,
            orderId: "OD428761902346",
            returnId: "RTN100246",
            product: "boAt Airdopes 141",
            quantity: 1,
            returnDate: "07 Dec 2026",
            expectedDate: "09 Dec 2026",
            courier: "Ekart Logistics",
            trackingId: "FMPC987654321",
            status: "In Transit",
        },
        {
            id: 3,
            orderId: "OD428761902347",
            returnId: "RTN100247",
            product: "Men's Casual Sneakers",
            quantity: 2,
            returnDate: "06 Dec 2026",
            expectedDate: "08 Dec 2026",
            courier: "Delhivery",
            trackingId: "DLV123456789",
            status: "Delayed",
        },
        {
            id: 4,
            orderId: "OD428761902348",
            returnId: "RTN100248",
            product: "HP Wireless Mouse",
            quantity: 1,
            returnDate: "05 Dec 2026",
            expectedDate: "07 Dec 2026",
            courier: "Ekart Logistics",
            trackingId: "FMPC456789123",
            status: "Packet Not Received",
        },
    ];

    // Summary Counts
    const notReceivedCount = returnPackets.filter(
        item => item.status === "Packet Not Received"
    ).length;

    const inTransitCount = returnPackets.filter(
        item => item.status === "In Transit"
    ).length;

    const delayedCount = returnPackets.filter(
        item => item.status === "Delayed"
    ).length;


    // Search Filter
    const filteredData = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        if (!searchText) return returnPackets;

        return returnPackets.filter(item =>
            [
                item.orderId,
                item.returnId,
                item.product,
                item.courier,
                item.trackingId,
                item.status,
                item.returnDate,
                item.expectedDate,
            ].some(value =>
                String(value).toLowerCase().includes(searchText)
            )
        );
    }, [search]);


    // Status Badge
    const getStatusClass = (status) => {
        switch (status) {
            case "Packet Not Received":
            case "In Transit":
                return "text-bg-primary";

            case "Delayed":
                return "text-bg-warning";

            default:
                return "text-bg-secondary";
        }
    };


    // Table Columns
    const columns = [
        {
            name: "Order Details",
            selector: row => row.orderId,
            sortable: true,
            minWidth: "190px",
            cell: row => (
                <div className="py-2">
                    <div className="fw-semibold text-primary">
                        {row.orderId}
                    </div>
                    <div className="text-muted small">
                        {row.product}
                    </div>
                    <small className="text-muted">
                        Qty: {row.quantity}
                    </small>
                </div>
            ),
        },
        {
            name: "Return ID",
            selector: row => row.returnId,
            sortable: true,
            minWidth: "115px",
        },
        {
            name: "Return Date",
            selector: row => row.returnDate,
            sortable: true,
            minWidth: "115px",
        },
        {
            name: "Expected Date",
            selector: row => row.expectedDate,
            sortable: true,
            minWidth: "125px",
        },
        {
            name: "Courier Details",
            selector: row => row.courier,
            sortable: true,
            minWidth: "160px",
            cell: row => (
                <div className="py-2">
                    <div>{row.courier}</div>
                    <small className="text-muted">
                        {row.trackingId}
                    </small>
                </div>
            ),
        },
        {
            name: "Status",
            selector: row => row.status,
            sortable: true,
            minWidth: "155px",
            cell: row => (
                <span className={`badge ${getStatusClass(row.status)}`}>
                    {row.status}
                </span>
            ),
        },
    ];


    // DataTable Styles
    const customStyles = {
        table: {
            style: {
                fontSize: "13px",
            },
        },
        headRow: {
            style: {
                backgroundColor: "#f8f9fa",
                borderBottom: "1px solid #dee2e6",
                minHeight: "42px",
            },
        },
        headCells: {
            style: {
                fontWeight: "600",
                fontSize: "12px",
                color: "#495057",
                paddingLeft: "12px",
                paddingRight: "12px",
            },
        },
        cells: {
            style: {
                paddingLeft: "12px",
                paddingRight: "12px",
                fontSize: "12px",
            },
        },
        rows: {
            style: {
                minHeight: "60px",
                borderBottom: "1px solid #eee",
            },
        },
        pagination: {
            style: {
                fontSize: "12px",
                borderTop: "1px solid #dee2e6",
            },
        },
    };


    return (
        <>
            {/* Offcanvas Sidebar */}
            <div
                className={`offcanvas offcanvas-end ${isOpen ? "show" : ""}`}
                tabIndex="-1"
                style={{
                    width: "min(900px, 100vw)",
                    visibility: isOpen ? "visible" : "hidden",
                }}
                aria-labelledby="returnPacketTitle"
                aria-hidden={!isOpen}
            >

                {/* Header */}
                <div className="offcanvas-header border-bottom py-3">

                    <h6
                        className="offcanvas-title fw-semibold mb-0"
                        id="returnPacketTitle"
                    >
                        Did Not Receive Return Packet
                    </h6>

                    <button
                        type="button"
                        className="btn btn-light btn-sm border-0"
                        onClick={toggle}
                        aria-label="Close"
                    >
                        <FiX size={20} />
                    </button>

                </div>


                {/* Body */}
                <div className="offcanvas-body p-0">

                    <div className="container-fluid p-3">

                        {/* Summary Cards */}
                        <div className="row g-2 mb-4">

                            <div className="col-6 col-md-3">
                                <div className="card border-0 border-start border-3 border-primary bg-light shadow-sm h-100">
                                    <div className="card-body p-2">
                                        <small className="text-muted fw-medium">
                                            Packet Not Received
                                        </small>
                                        <h4 className="fw-bold text-primary mb-0 mt-2">
                                            {String(notReceivedCount).padStart(2, "0")}
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            <div className="col-6 col-md-3">
                                <div className="card border-0 border-start border-3 border-primary bg-light shadow-sm h-100">
                                    <div className="card-body p-2">
                                        <small className="text-muted fw-medium">
                                            In Transit
                                        </small>
                                        <h4 className="fw-bold text-primary mb-0 mt-2">
                                            {String(inTransitCount).padStart(2, "0")}
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            <div className="col-6 col-md-3">
                                <div className="card border-0 border-start border-3 border-primary bg-light shadow-sm h-100">
                                    <div className="card-body p-2">
                                        <small className="text-muted fw-medium">
                                            Delayed
                                        </small>
                                        <h4 className="fw-bold text-primary mb-0 mt-2">
                                            {String(delayedCount).padStart(2, "0")}
                                        </h4>
                                    </div>
                                </div>
                            </div>

                        </div>


                        {/* Return Packet Details */}
                        <div className="row">
                            <div className="col-12">

                                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">

                                    <h6 className="fw-semibold mb-0">
                                        Return Packet Details
                                    </h6>

                                    {/* Search */}
                                    <div
                                        className="input-group input-group-sm"
                                        style={{ maxWidth: "260px" }}
                                    >
                                        <span className="input-group-text bg-white">
                                            <FiSearch size={15} />
                                        </span>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search return packets..."
                                            value={search}
                                            onChange={e => setSearch(e.target.value)}
                                        />

                                        {search && (
                                            <button
                                                className="btn btn-outline-secondary"
                                                type="button"
                                                onClick={() => setSearch("")}
                                            >
                                                <FiX size={14} />
                                            </button>
                                        )}
                                    </div>

                                </div>


                                {/* Data Table */}
                                <DataTable
                                    columns={columns}
                                    data={filteredData}
                                    customStyles={customStyles}
                                    responsive
                                    striped
                                    highlightOnHover
                                    persistTableHead
                                    pagination
                                    paginationPerPage={10}
                                    paginationRowsPerPageOptions={[5, 10, 20, 50]}
                                    noDataComponent={
                                        <div className="text-muted py-4">
                                            No return packets found.
                                        </div>
                                    }
                                />

                            </div>
                        </div>


                        {/* Information */}
                        <div className="row mt-3">

                            <div className="col-12">

                                <div className="card border-0 bg-light">

                                    <div className="card-body">

                                        <div className="d-flex gap-2">

                                            <FiBox
                                                size={22}
                                                className="text-secondary flex-shrink-0"
                                            />

                                            <div>

                                                <div className="fw-semibold">
                                                    Return Packet Information
                                                </div>

                                                <small className="text-muted">
                                                    This section helps sellers track return
                                                    shipments that have not yet been received.
                                                    Check courier tracking details for delayed
                                                    or missing packets.
                                                </small>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Backdrop */}
            {isOpen && (
                <div
                    className="offcanvas-backdrop fade show"
                    onClick={toggle}
                />
            )}

        </>
    );
};

export default DidNotReceiveReturnPacketSidebar;
