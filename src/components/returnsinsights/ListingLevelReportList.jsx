
import React from "react";
import {
    Card,
    CardBody,
    Badge,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FiPackage,
    FiShoppingBag,
    FiInfo,
    FiBox,
    FiTrendingUp,
} from "react-icons/fi";

import ProImg from "../../assets/images/seller/pro-1.jpg";

// DUMMY LISTING REPORT DATA
const listingReportData = [
    // {
    //     id: 1,
    //     product: "Premium Duffel Bag",
    //     sku: "ZK-DUF-001",
    //     vertical: "DuffelBag",
    //     category: "Travel Bags",
    //     brand: "ZIPRAVEL",
    //     listingPrice: 899,
    //     status: "Active",
    // },
    // {
    //     id: 2,
    //     product: "Classic Travel Backpack",
    //     sku: "ZK-BAG-002",
    //     vertical: "Backpack",
    //     category: "Bags & Accessories",
    //     brand: "ZIPRAVEL",
    //     listingPrice: 1299,
    //     status: "Active",
    // },
    // {
    //     id: 3,
    //     product: "Laptop Office Bag",
    //     sku: "ZK-LAP-003",
    //     vertical: "Laptop Bags",
    //     category: "Laptop Bags",
    //     brand: "ZRG",
    //     listingPrice: 749,
    //     status: "Pending",
    // },
    // {
    //     id: 4,
    //     product: "Lightweight Travel Bag",
    //     sku: "ZK-TRV-004",
    //     vertical: "Travel Bags",
    //     category: "Luggage & Travel",
    //     brand: "ZIPRAVEL MART",
    //     listingPrice: 1599,
    //     status: "Active",
    // },
    // {
    //     id: 5,
    //     product: "Everyday Handbag",
    //     sku: "ZK-HBG-005",
    //     vertical: "Handbags",
    //     category: "Bags & Accessories",
    //     brand: "ZRG",
    //     listingPrice: 599,
    //     status: "Inactive",
    // },
];

const ListingLevelReportList = ({
    data = listingReportData,
}) => {

    const columns = [
        {
            name: "Product Details",
            selector: row => row.product,
            sortable: true,
            minWidth: "260px",
            cell: row => (
                <div className="d-flex align-items-center gap-2 py-2">
                    <img
                        src={ProImg}
                        alt={row.product}
                        className="rounded border flex-shrink-0"
                        style={{
                            width: "48px",
                            height: "48px",
                            objectFit: "cover",
                        }}
                    />

                    <div>
                        <div className="fw-semibold text-dark small">
                            {row.product}
                        </div>

                        <div className="text-muted small">
                            SKU: {row.sku}
                        </div>

                        <div className="text-secondary small">
                            {row.vertical}
                        </div>
                    </div>
                </div>
            ),
        },
        {
            name: "Vertical",
            selector: row => row.vertical,
            sortable: true,
            minWidth: "130px",
        },
        {
            name: "Category",
            selector: row => row.category,
            sortable: true,
            minWidth: "160px",
        },
        {
            name: "Brand",
            selector: row => row.brand,
            sortable: true,
            minWidth: "140px",
        },
        {
            name: "Listing Price",
            selector: row => row.listingPrice,
            sortable: true,
            right: true,
            cell: row => (
                <span className="fw-semibold text-dark">
                    ₹{row.listingPrice.toLocaleString("en-IN")}
                </span>
            ),
        },
        {
            name: "Status",
            selector: row => row.status,
            sortable: true,
            center: true,
            cell: row => (
                <Badge
                    color={
                        row.status === "Active"
                            ? "success"
                            : row.status === "Pending"
                                ? "warning"
                                : "secondary"
                    }
                    className="fw-medium px-2 py-1"
                >
                    {row.status}
                </Badge>
            ),
        },
    ];

    const customStyles = {
        table: {
            style: {
                backgroundColor: "#ffffff",
            },
        },
        headRow: {
            style: {
                backgroundColor: "#f8f9fa",
                borderBottom: "1px solid #e9ecef",
                minHeight: "45px",
            },
        },
        headCells: {
            style: {
                fontWeight: "600",
                color: "#495057",
                paddingLeft: "14px",
                paddingRight: "14px",
            },
        },
        rows: {
            style: {
                minHeight: "62px",
                borderBottom: "1px solid #f0f0f0",
            },
            highlightOnHoverStyle: {
                backgroundColor: "#f8fbff",
                transition: "0.2s",
                outline: "none",
            },
        },
        cells: {
            style: {
                color: "#495057",
                paddingLeft: "14px",
                paddingRight: "14px",
            },
        },
        pagination: {
            style: {
                borderTop: "1px solid #eeeeee",
            },
        },
    };

    // EMPTY STATE
    const EmptyState = () => (
        <div className="d-flex flex-column align-items-center justify-content-center text-center py-5 px-3">
            <div
                className="position-relative d-flex align-items-center justify-content-center mb-3"
                style={{
                    width: 100,
                    height: 75,
                }}
            >
                <div
                    className="position-absolute rounded-circle bg-light"
                    style={{
                        width: 82,
                        height: 62,
                        bottom: 0,
                        right: 0,
                    }}
                />

                <div
                    className="position-absolute bg-success rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                        width: 34,
                        height: 34,
                        top: 0,
                        left: 0,
                    }}
                >
                    <FiShoppingBag size={17} className="text-white" />
                </div>

                <FiBox
                    size={42}
                    className="text-secondary position-relative"
                />
            </div>

            <h6 className="fw-semibold text-secondary mb-1">
                No insights available
            </h6>

            <p className="small text-muted mb-0">
                Looks like you have implemented all recommendations.
                Stay tuned for more.
            </p>
        </div>
    );

    return (
        <Card className="border rounded-3 shadow-sm">
            <CardBody className="p-0">

                {/* <div className="d-flex justify-content-between align-items-center px-3 py-3 border-bottom">
                    <div>
                        <h6 className="fw-semibold mb-1">
                            Listing Level Report
                        </h6>
                        <small className="text-muted">
                            Product-wise listing performance
                        </small>
                    </div>

                    <div className="d-flex align-items-center gap-2 text-muted">
                        <FiTrendingUp size={17} />
                        <FiInfo size={15} />
                    </div>
                </div> */}

                <DataTable
                    columns={columns}
                    data={data}
                    customStyles={customStyles}
                    noDataComponent={<EmptyState />}
                    pagination={data.length > 0}
                    paginationPerPage={10}
                    paginationRowsPerPageOptions={[5, 10, 20, 50]}
                    highlightOnHover
                    responsive
                    persistTableHead
                />

            </CardBody>
        </Card>
    );
};

export default ListingLevelReportList;
