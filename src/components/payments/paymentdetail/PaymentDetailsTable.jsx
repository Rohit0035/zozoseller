
import React, { useMemo, useState } from "react";

import {
    Alert,
    Badge,
    Card,
    CardBody,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
    Button,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FaSlidersH,
    FaCheck,
} from "react-icons/fa";

import {
    formatPaymentCurrency,
    getPaymentStatusColor,
} from "../../../data/paymentDetailData";
import SettlementDetailsSidebar from "../SettlementDetailsSidebar";
import proimg from "../../../assets/images/seller/pro-1.jpg"

export const paymentDetailData = [
    {
        id: 1,
        orderId: "OD20261208001",
        orderItemId: "ITEM10001",
        product: "Wireless Bluetooth Headphones",
        sku: "WH-BLK-001",
        paymentDate: "2026-12-10",
        expectedDate: "2026-12-12",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Order Payment",
        grossAmount: 2499,
        deductions: 249,
        tax: 45,
        netAmount: 2205,
        status: "Scheduled",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 2,
        orderId: "OD20261208002",
        orderItemId: "ITEM10002",
        product: "Men's Casual Shirt",
        sku: "SH-MEN-002",
        paymentDate: "2026-12-08",
        expectedDate: "2026-12-08",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Order Payment",
        grossAmount: 1499,
        deductions: 149,
        tax: 27,
        netAmount: 1323,
        status: "Paid",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 3,
        orderId: "OD20261208003",
        orderItemId: "ITEM10003",
        product: "Kitchen Storage Container",
        sku: "KT-CON-003",
        paymentDate: "2026-12-11",
        expectedDate: "2026-12-13",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Order Payment",
        grossAmount: 899,
        deductions: 89,
        tax: 16,
        netAmount: 794,
        status: "Processing",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 4,
        orderId: "OD20261208004",
        orderItemId: "ITEM10004",
        product: "Cotton Bedsheet",
        sku: "HB-BED-004",
        paymentDate: "2026-12-07",
        expectedDate: "2026-12-07",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Order Payment",
        grossAmount: 1899,
        deductions: 189,
        tax: 34,
        netAmount: 1676,
        status: "Paid",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 5,
        orderId: "OD20261208005",
        orderItemId: "ITEM10005",
        product: "Smart LED Bulb",
        sku: "EL-LED-005",
        paymentDate: "2026-12-12",
        expectedDate: "2026-12-14",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Order Payment",
        grossAmount: 599,
        deductions: 59,
        tax: 11,
        netAmount: 529,
        status: "Scheduled",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 6,
        orderId: "OD20261208006",
        orderItemId: "ITEM10006",
        product: "Running Sports Shoes",
        sku: "SH-RUN-006",
        paymentDate: "2026-12-06",
        expectedDate: "2026-12-06",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Order Payment",
        grossAmount: 3299,
        deductions: 329,
        tax: 59,
        netAmount: 2911,
        status: "Paid",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 7,
        orderId: "OD20261208007",
        orderItemId: "ITEM10007",
        product: "Women's Handbag",
        sku: "FB-BAG-007",
        paymentDate: "2026-12-13",
        expectedDate: "2026-12-15",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Order Payment",
        grossAmount: 2199,
        deductions: 219,
        tax: 40,
        netAmount: 1940,
        status: "Scheduled",
        category: "orders",
        serviceCategory: "",
    },
    {
        id: 8,
        orderId: "OD20261208008",
        orderItemId: "ITEM10008",
        product: "Stainless Steel Bottle",
        sku: "KT-BOT-008",
        paymentDate: "2026-12-05",
        expectedDate: "2026-12-05",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Order Payment",
        grossAmount: 799,
        deductions: 79,
        tax: 14,
        netAmount: 706,
        status: "Paid",
        category: "orders",
        serviceCategory: "",
    },

    // MP Fee Rebate
    {
        id: 9,
        orderId: "OD20261208001",
        orderItemId: "ITEM10001",
        product: "Wireless Bluetooth Headphones",
        sku: "WH-BLK-001",
        paymentDate: "2026-12-08",
        expectedDate: "2026-12-08",
        paymentType: "Postpaid",
        paymentStatus: "Previous",
        transactionType: "Commission Rebate",
        grossAmount: 120,
        deductions: 0,
        tax: 0,
        netAmount: 120,
        status: "Paid",
        category: "rebate",
        serviceCategory: "",
    },
    {
        id: 10,
        orderId: "OD20261208003",
        orderItemId: "ITEM10003",
        product: "Kitchen Storage Container",
        sku: "KT-CON-003",
        paymentDate: "2026-12-11",
        expectedDate: "2026-12-13",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Commission Rebate",
        grossAmount: 85,
        deductions: 0,
        tax: 0,
        netAmount: 85,
        status: "Scheduled",
        category: "rebate",
        serviceCategory: "",
    },
    {
        id: 11,
        orderId: "OD20261208004",
        orderItemId: "ITEM10004",
        product: "Cotton Bedsheet",
        sku: "HB-BED-004",
        paymentDate: "2026-12-07",
        expectedDate: "2026-12-07",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Commission Rebate",
        grossAmount: 95,
        deductions: 0,
        tax: 0,
        netAmount: 95,
        status: "Paid",
        category: "rebate",
        serviceCategory: "",
    },

    // Services and Fines
    {
        id: 12,
        orderId: "OD20261208002",
        orderItemId: "ITEM10002",
        product: "Men's Casual Shirt",
        sku: "SH-MEN-002",
        paymentDate: "2026-12-10",
        expectedDate: "2026-12-12",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Storage Service Fee",
        grossAmount: 77,
        deductions: 0,
        tax: 0,
        netAmount: -77,
        status: "Scheduled",
        category: "services",
        serviceCategory: "storage",
    },
    {
        id: 13,
        orderId: "OD20261208003",
        orderItemId: "ITEM10003",
        product: "Kitchen Storage Container",
        sku: "KT-CON-003",
        paymentDate: "2026-12-08",
        expectedDate: "2026-12-08",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Late Dispatch Fine",
        grossAmount: 150,
        deductions: 150,
        tax: 0,
        netAmount: -150,
        status: "Deducted",
        category: "services",
        serviceCategory: "fines",
    },
    {
        id: 14,
        orderId: "OD20261208005",
        orderItemId: "ITEM10005",
        product: "Smart LED Bulb",
        sku: "EL-LED-005",
        paymentDate: "2026-12-12",
        expectedDate: "2026-12-14",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Ads Campaign Fee",
        grossAmount: 250,
        deductions: 250,
        tax: 45,
        netAmount: -295,
        status: "Scheduled",
        category: "services",
        serviceCategory: "ads",
    },
    {
        id: 15,
        orderId: "OD20261208006",
        orderItemId: "ITEM10006",
        product: "Running Sports Shoes",
        sku: "SH-RUN-006",
        paymentDate: "2026-12-06",
        expectedDate: "2026-12-06",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Recall Service Fee",
        grossAmount: 110,
        deductions: 110,
        tax: 20,
        netAmount: -130,
        status: "Deducted",
        category: "services",
        serviceCategory: "recall",
    },
    {
        id: 16,
        orderId: "OD20261208007",
        orderItemId: "ITEM10007",
        product: "Women's Handbag",
        sku: "FB-BAG-007",
        paymentDate: "2026-12-13",
        expectedDate: "2026-12-15",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Value Added Service Fee",
        grossAmount: 199,
        deductions: 199,
        tax: 36,
        netAmount: -235,
        status: "Scheduled",
        category: "services",
        serviceCategory: "valueAdded",
    },
    {
        id: 17,
        orderId: "OD20261208008",
        orderItemId: "ITEM10008",
        product: "Stainless Steel Bottle",
        sku: "KT-BOT-008",
        paymentDate: "2026-12-05",
        expectedDate: "2026-12-05",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Google Ads Fee",
        grossAmount: 300,
        deductions: 300,
        tax: 54,
        netAmount: -354,
        status: "Deducted",
        category: "services",
        serviceCategory: "googleAds",
    },
    {
        id: 18,
        orderId: "OD20261208001",
        orderItemId: "ITEM10001",
        product: "Wireless Bluetooth Headphones",
        sku: "WH-BLK-001",
        paymentDate: "2026-12-11",
        expectedDate: "2026-12-13",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Insights Subscription",
        grossAmount: 149,
        deductions: 149,
        tax: 27,
        netAmount: -176,
        status: "Scheduled",
        category: "services",
        serviceCategory: "insights",
    },
    {
        id: 19,
        orderId: "OD20261208002",
        orderItemId: "ITEM10002",
        product: "Men's Casual Shirt",
        sku: "SH-MEN-002",
        paymentDate: "2026-12-07",
        expectedDate: "2026-12-07",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Support Service Fee",
        grossAmount: 99,
        deductions: 99,
        tax: 18,
        netAmount: -117,
        status: "Deducted",
        category: "services",
        serviceCategory: "support",
    },
    {
        id: 20,
        orderId: "OD20261208004",
        orderItemId: "ITEM10004",
        product: "Cotton Bedsheet",
        sku: "HB-BED-004",
        paymentDate: "2026-12-09",
        expectedDate: "2026-12-09",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Review Accelerator Fee",
        grossAmount: 199,
        deductions: 199,
        tax: 36,
        netAmount: -235,
        status: "Scheduled",
        category: "services",
        serviceCategory: "review",
    },

    // Protection Fund
    {
        id: 21,
        orderId: "OD20261208004",
        orderItemId: "ITEM10004",
        product: "Cotton Bedsheet",
        sku: "HB-BED-004",
        paymentDate: "2026-12-09",
        expectedDate: "2026-12-09",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Protection Fund",
        grossAmount: 50,
        deductions: 0,
        tax: 0,
        netAmount: -50,
        status: "Deducted",
        category: "protection",
        serviceCategory: "",
    },
    {
        id: 22,
        orderId: "OD20261208007",
        orderItemId: "ITEM10007",
        product: "Women's Handbag",
        sku: "FB-BAG-007",
        paymentDate: "2026-12-13",
        expectedDate: "2026-12-15",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Protection Fund",
        grossAmount: 75,
        deductions: 0,
        tax: 0,
        netAmount: -75,
        status: "Scheduled",
        category: "protection",
        serviceCategory: "",
    },

    // Taxation
    {
        id: 23,
        orderId: "OD20261208005",
        orderItemId: "ITEM10005",
        product: "Smart LED Bulb",
        sku: "EL-LED-005",
        paymentDate: "2026-12-12",
        expectedDate: "2026-12-14",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "TDS",
        grossAmount: 35,
        deductions: 35,
        tax: 35,
        netAmount: -35,
        status: "Scheduled",
        category: "taxation",
        serviceCategory: "",
    },
    {
        id: 24,
        orderId: "OD20261208008",
        orderItemId: "ITEM10008",
        product: "Stainless Steel Bottle",
        sku: "KT-BOT-008",
        paymentDate: "2026-12-05",
        expectedDate: "2026-12-05",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "TCS",
        grossAmount: 28,
        deductions: 28,
        tax: 28,
        netAmount: -28,
        status: "Deducted",
        category: "taxation",
        serviceCategory: "",
    },
];

const PaymentDetailsTable = ({
    data,
    activeTab,
    totalAmount,
    totalRecords,
}) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const defaultVisibleColumns = [
        "sku",
        "description",
        "orderItemId",
        "orderId",
        "saleAmount",
        "refundAmount",
        "offerAmount",
        "sellerShare",
        "customerAddons",
        "marketplaceFees",
        "taxes",
        "offerAdjustments",
        "settlementAmount",
        "dispatchDate",
        "dueDate",
        "fulfillmentType",
        "channel",
    ];

    const [visibleColumns, setVisibleColumns] = useState(
        defaultVisibleColumns
    );

    const allColumns = useMemo(() => [
        {
            id: "sku",
            name: "SKU",
            cell: (row) => (
                <div className="d-flex align-items-center gap-2">
                    {/* <span>{row.sku || "-"}</span> */}
                   
                        <img
                            src={proimg}
                            alt="Product"
                            width="35"
                            height="35"
                            className="rounded"
                            style={{ objectFit: "cover" }}
                        />
                   
                </div>
            ),
            sortable: true,
            minWidth: "150px",
        },
        {
            id: "description",
            name: "Description",
            selector: (row) => row.description,
            sortable: true,
            minWidth: "190px",
        },
        {
            id: "orderItemId",
            name: "Order Item ID",
            selector: (row) => row.orderItemId,
            sortable: true,
            minWidth: "145px",
        },
        {
            id: "orderId",
            name: "Order ID",
            selector: (row) => row.orderId,
            sortable: true,
            minWidth: "145px",
        },
        {
            id: "saleAmount",
            name: "Sale Amount",
            selector: (row) => row.saleAmount,
            sortable: true,
            right: true,
            minWidth: "125px",
            cell: (row) => formatPaymentCurrency(row.saleAmount),
        },
        {
            id: "refundAmount",
            name: "Refund Amount",
            selector: (row) => row.refundAmount,
            sortable: true,
            right: true,
            minWidth: "130px",
            cell: (row) => formatPaymentCurrency(row.refundAmount),
        },
        {
            id: "offerAmount",
            name: "Offer Amount",
            selector: (row) => row.offerAmount,
            sortable: true,
            right: true,
            minWidth: "120px",
            cell: (row) => formatPaymentCurrency(row.offerAmount),
        },
        {
            id: "sellerShare",
            name: "Seller Share",
            selector: (row) => row.sellerShare,
            sortable: true,
            right: true,
            minWidth: "120px",
            cell: (row) => formatPaymentCurrency(row.sellerShare),
        },
        {
            id: "customerAddons",
            name: "Customer Add-ons",
            selector: (row) => row.customerAddons,
            sortable: true,
            right: true,
            minWidth: "145px",
            cell: (row) => formatPaymentCurrency(row.customerAddons),
        },
        {
            id: "marketplaceFees",
            name: "Marketplace Fees",
            selector: (row) => row.marketplaceFees,
            sortable: true,
            right: true,
            minWidth: "145px",
            cell: (row) => formatPaymentCurrency(row.marketplaceFees),
        },
        {
            id: "taxes",
            name: "Taxes",
            selector: (row) => row.taxes,
            sortable: true,
            right: true,
            minWidth: "100px",
            cell: (row) => formatPaymentCurrency(row.taxes),
        },
        {
            id: "offerAdjustments",
            name: "Offer Adjustments",
            selector: (row) => row.offerAdjustments,
            sortable: true,
            right: true,
            minWidth: "145px",
            cell: (row) => formatPaymentCurrency(row.offerAdjustments),
        },
        {
            id: "settlementAmount",
            name: "Settlement Amount",
            selector: (row) => row.settlementAmount,
            sortable: true,
            right: true,
            minWidth: "150px",
            cell: (row) => (
                <span
                    className={`fw-semibold ${row.settlementAmount < 0
                        ? "text-danger"
                        : "text-success"
                        }`}
                >
                    {formatPaymentCurrency(row.settlementAmount)}
                </span>
            ),
        },
        {
            id: "dispatchDate",
            name: "Dispatch Date",
            selector: (row) => row.dispatchDate,
            sortable: true,
            minWidth: "125px",
        },
        {
            id: "dueDate",
            name: "Due Date",
            selector: (row) => row.dueDate,
            sortable: true,
            minWidth: "115px",
        },
        {
            id: "fulfillmentType",
            name: "Fulfillment Type",
            selector: (row) => row.fulfillmentType,
            sortable: true,
            minWidth: "140px",
        },
        {
            id: "channel",
            name: "Channel",
            selector: (row) => row.channel,
            sortable: true,
            minWidth: "120px",
        },
    ], []);

    // Map existing demo data to the new table fields.
    const tableData = useMemo(() => {
        return (data || []).map((row) => ({
            ...row,

            description:
                row.description ||
                row.product ||
                row.transactionType ||
                "-",

            saleAmount:
                row.saleAmount ?? row.grossAmount ?? 0,

            refundAmount:
                row.refundAmount ?? 0,

            offerAmount:
                row.offerAmount ?? 0,

            sellerShare:
                row.sellerShare ??
                Math.max(
                    0,
                    (row.grossAmount || 0) - (row.deductions || 0)
                ),

            customerAddons:
                row.customerAddons ?? 0,

            marketplaceFees:
                row.marketplaceFees ?? row.deductions ?? 0,

            taxes:
                row.taxes ?? row.tax ?? 0,

            offerAdjustments:
                row.offerAdjustments ?? 0,

            settlementAmount:
                row.settlementAmount ?? row.netAmount ?? 0,

            dispatchDate:
                row.dispatchDate || row.paymentDate || "-",

            dueDate:
                row.dueDate || row.expectedDate || "-",

            fulfillmentType:
                row.fulfillmentType || "Seller Fulfilled",

            channel:
                row.channel || "Marketplace",
        }));
    }, [data]);

    const columns = allColumns.filter((column) =>
        visibleColumns.includes(column.id)
    );

    const toggleColumn = (columnId) => {
        setVisibleColumns((previous) =>
            previous.includes(columnId)
                ? previous.filter((id) => id !== columnId)
                : [...previous, columnId]
        );
    };

    const selectAllColumns = () => {
        setVisibleColumns(allColumns.map((column) => column.id));
    };

    const resetColumns = () => {
        setVisibleColumns(defaultVisibleColumns);
    };


    const [settlementOpen, setSettlementOpen] = useState(false);

    const settlementData = {
        productName: "ZIPRAVEL Urban Pro Cylinder Duffle Bag",
        image: "/product.png",
        skuId: "ZRGB3283004A",
        orderItemId: "439238902710305100",
        orderId: "OD439238902710305100",
    };

    const [selectedSettlement, setSelectedSettlement] = useState(null);

    const handleRowClick = (row) => {
        setSelectedSettlement(row);
        setSettlementOpen(true);
    };

    return (
        <>
            <Alert color="light" className="border mb-3">
                <div className="d-flex align-items-start gap-2">
                    <i className="bi bi-info-circle text-primary mt-1" />

                    <div>
                        <strong>Payment Details</strong>

                        <div className="small text-muted">
                            Review your payment transactions, expected
                            settlement dates, deductions and net payable amount.
                        </div>
                    </div>
                </div>
            </Alert>

            <Card className="border-0 shadow-sm mb-3">
                <CardBody>
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                        <div>
                            <small className="text-muted d-block">
                                Total Net Payment
                            </small>

                            <h4
                                className={`mb-0 fw-semibold ${totalAmount < 0
                                    ? "text-danger"
                                    : "text-success"
                                    }`}
                            >
                                {formatPaymentCurrency(totalAmount)}
                            </h4>
                        </div>

                        <div>
                            <small className="text-muted d-block">
                                Total Transactions
                            </small>

                            <h5 className="mb-0">
                                {totalRecords}
                            </h5>
                        </div>

                        <div>
                            <small className="text-muted d-block">
                                Selected Category
                            </small>

                            <h6 className="mb-0 text-capitalize">
                                {activeTab === "rebate"
                                    ? "MP Fee Rebate"
                                    : activeTab === "protection"
                                        ? "Protection Fund"
                                        : activeTab}
                            </h6>
                        </div>

                    </div>
                </CardBody>
            </Card>

            {/* Customize Columns */}
            <div className="d-flex justify-content-end align-items-center mb-2">

                <Dropdown
                    isOpen={dropdownOpen}
                    toggle={() => setDropdownOpen((prev) => !prev)}
                >
                    <DropdownToggle
                        color="light"
                        className="border btn-sm"
                    >
                        <FaSlidersH className="me-2" />
                        Customize Columns
                    </DropdownToggle>

                    <DropdownMenu
                        end
                        className="shadow border-0"
                        style={{ minWidth: "245px" }}
                    >
                        <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
                            <strong className="small">
                                Show / Hide Columns
                            </strong>

                            <span className="text-muted small">
                                {visibleColumns.length}/{allColumns.length}
                            </span>
                        </div>

                        <div
                            style={{
                                maxHeight: "320px",
                                overflowY: "auto",
                            }}
                        >
                            {allColumns.map((column) => {
                                const isVisible = visibleColumns.includes(
                                    column.id
                                );

                                return (
                                    <DropdownItem
                                        key={column.id}
                                        toggle={false}
                                        onClick={() =>
                                            toggleColumn(column.id)
                                        }
                                        className="d-flex align-items-center gap-2 py-2"
                                    >
                                        <span
                                            className="d-flex align-items-center justify-content-center border rounded"
                                            style={{
                                                width: "17px",
                                                height: "17px",
                                                flexShrink: 0,
                                                background: isVisible
                                                    ? "#0d6efd"
                                                    : "#fff",
                                                borderColor: isVisible
                                                    ? "#0d6efd"
                                                    : "#ced4da",
                                                color: "#fff",
                                            }}
                                        >
                                            {isVisible && (
                                                <FaCheck size={10} />
                                            )}
                                        </span>

                                        <span className="small">
                                            {column.name}
                                        </span>
                                    </DropdownItem>
                                );
                            })}
                        </div>

                        <div className="d-flex justify-content-between border-top p-2">
                            <button
                                type="button"
                                className="btn btn-link btn-sm text-decoration-none p-0"
                                onClick={selectAllColumns}
                            >
                                Select All
                            </button>

                            <button
                                type="button"
                                className="btn btn-link btn-sm text-decoration-none p-0"
                                onClick={resetColumns}
                            >
                                Reset
                            </button>
                        </div>
                    </DropdownMenu>
                </Dropdown>

            </div>

            <div className="border rounded">
                <DataTable
                    columns={columns}
                    data={paymentDetailData}
                    pagination
                    highlightOnHover
                    pointerOnHover
                    responsive
                    striped
                    persistTableHead
                    onRowClicked={handleRowClick}
                    noDataComponent={
                        <div className="text-center py-5 text-muted">
                            No payment records found
                        </div>
                    }
                />
            </div>

            {/*SettlementDetailsSidebar   */}
            <SettlementDetailsSidebar
                isOpen={settlementOpen}
                toggle={() => setSettlementOpen(false)}
                data={settlementData}

            />
        </>
    );
};

export default PaymentDetailsTable;