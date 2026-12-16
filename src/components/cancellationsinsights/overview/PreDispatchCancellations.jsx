
import React, { useState } from "react";
import {
    Row,
    Col,
    Table,
    Button,
    UncontrolledTooltip,
} from "reactstrap";

import {
    FaInfoCircle,
    FaChevronRight,
    FaTimes,
} from "react-icons/fa";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import ProImg from "../../../assets/images/seller/pro-1.jpg";

const cancellationData = [
    {
        id: 1,
        reason: "MarketPlace",
        share: "60.00%",
        units: 3,
        amount: "₹2,001",
        subReason: "Flipkart Protection: Buyer Fraud Detected",
        subShare: "100.00%",
        products: [
            {
                id: 1,
                name: "ZIPRAVEL Urban Tech Backpack Waterproof Backpack",
                sku: "ZRPB326005A",
                units: 1,
                amount: "₹1,001",
                share: "33.33%",
                image: ProImg,
            },
            {
                id: 2,
                name: "ZIPRAVEL Flex Pro Duffle Bag Gym Duffel Bag",
                sku: "ZR GBS326004C",
                units: 1,
                amount: "₹402",
                share: "33.33%",
                image: ProImg,
            },
            {
                id: 3,
                name: "ZIPRAVEL Black & Lime Green Gym and Travel Duffel Bag",
                sku: "ZR GBS326006B",
                units: 1,
                amount: "₹598",
                share: "33.33%",
                image: ProImg,
            },
        ],
    },
    {
        id: 2,
        reason: "Customer",
        share: "40.00%",
        units: 2,
        amount: "₹1,436",
        subReason: "Customer Requested Cancellation",
        subShare: "100.00%",
        products: [
            {
                id: 4,
                name: "ZIPRAVEL Travel Backpack",
                sku: "ZRPB326010A",
                units: 1,
                amount: "₹899",
                share: "50.00%",
                image: ProImg,
            },
            {
                id: 5,
                name: "ZIPRAVEL Gym Duffel Bag",
                sku: "ZR GBS326011B",
                units: 1,
                amount: "₹537",
                share: "50.00%",
                image: ProImg,
            },
        ],
    },
];

const PreDispatchCancellations = () => {
    const [showProducts, setShowProducts] = useState(false);
    const [selectedReason, setSelectedReason] = useState(1);

    const selectedData = cancellationData.find(
        (item) => item.id === selectedReason
    );

    const handleViewProducts = (id) => {
        setSelectedReason(id);
        setShowProducts(true);
    };

    const handleSubReasonClick = (id) => {
        setSelectedReason(id);
        setShowProducts(true);
    };

    const handleCloseProducts = () => {
        setShowProducts(false);
    };

    return (
        <>
            {/* Main Layout */}
            <Row className="g-0 border mt-2">

                {/* COLUMN 1 - REASONS */}
                <Col
                    xs="12"
                    md={showProducts ? 3 : 6}
                    className="border-end"
                >
                    <PerfectScrollbar
                        options={{ suppressScrollX: true }}
                        style={{ maxHeight: "280px" }}
                    >
                        <Table bordered={false} className="mb-0 align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th className="text-secondary fw-normal">
                                        Reasons
                                    </th>

                                    {!showProducts && (
                                        <>
                                            <th className="text-secondary fw-normal text-center">
                                                % Share{" "}
                                                <FaInfoCircle
                                                    id="preDispatchReasonShareInfo"
                                                    className="text-primary ms-1"
                                                />
                                                <UncontrolledTooltip
                                                    placement="top"
                                                    target="preDispatchReasonShareInfo"
                                                >
                                                    Percentage of total pre-dispatch
                                                    cancellations attributed to
                                                    this cancellation reason.
                                                </UncontrolledTooltip>
                                            </th>

                                            <th className="text-secondary fw-normal text-center">
                                                Cancellations
                                            </th>
                                        </>
                                    )}

                                    {showProducts && (
                                        <th className="text-end">
                                            <span className="text-secondary fw-normal">
                                                <Button
                                                    color="link"
                                                    className="p-0 text-secondary"
                                                    onClick={handleCloseProducts}
                                                >
                                                    <FaTimes />
                                                </Button>
                                            </span>
                                        </th>
                                    )}
                                </tr>
                            </thead>

                            <tbody>
                                {cancellationData.map((item) => (
                                    <tr
                                        key={item.id}
                                        className={
                                            selectedReason === item.id
                                                ? "table-primary"
                                                : ""
                                        }
                                    >
                                        <td className="text-secondary">
                                            {item.reason}
                                        </td>

                                        {!showProducts && (
                                            <>
                                                <td className="text-center text-secondary">
                                                    {item.share}
                                                </td>

                                                <td className="text-center">
                                                    <Row>
                                                        <Col xs="6">
                                                            <div className="small">
                                                                {item.units} units
                                                                <p className="text-secondary mb-0">
                                                                    {item.amount}
                                                                </p>
                                                            </div>
                                                        </Col>

                                                        <Col xs="6">
                                                            <Button
                                                                outline
                                                                color="primary"
                                                                size="sm"
                                                                className="ms-1"
                                                                onClick={() =>
                                                                    handleViewProducts(item.id)
                                                                }
                                                            >
                                                                View Products
                                                            </Button>
                                                        </Col>
                                                    </Row>
                                                </td>
                                            </>
                                        )}

                                        {showProducts && (
                                            <td className="text-end">
                                                <Button
                                                    outline
                                                    color="primary"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleViewProducts(item.id)
                                                    }
                                                >
                                                    View Products
                                                </Button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </PerfectScrollbar>
                </Col>

                {/* COLUMN 2 - SUB REASONS */}
                <Col
                    xs="12"
                    md={showProducts ? 3 : 6}
                    className="border-end"
                >
                    <PerfectScrollbar
                        options={{ suppressScrollX: true }}
                        style={{ maxHeight: "280px" }}
                    >
                        <Table bordered={false} className="mb-0 align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th className="text-secondary fw-normal">
                                        Top Sub-reasons for {selectedData.reason}{" "}

                                        <FaInfoCircle
                                            id="preDispatchSubReasonInfo"
                                            className="text-primary ms-1"
                                        />
                                        <UncontrolledTooltip
                                            placement="top"
                                            target="preDispatchSubReasonInfo"
                                        >
                                            Shows the specific reasons contributing
                                            to cancellations within the selected
                                            cancellation category.
                                        </UncontrolledTooltip>
                                    </th>

                                    {!showProducts && (
                                        <>
                                            <th className="text-secondary fw-normal text-center">
                                                % Share{" "}

                                                <FaInfoCircle
                                                    id="preDispatchSubShareInfo"
                                                    className="text-primary ms-1"
                                                />
                                                <UncontrolledTooltip
                                                    placement="top"
                                                    target="preDispatchSubShareInfo"
                                                >
                                                    Percentage of cancellations
                                                    within the selected reason
                                                    category attributed to this
                                                    sub-reason.
                                                </UncontrolledTooltip>
                                            </th>

                                            <th className="text-secondary fw-normal text-center">
                                                Cancellations
                                            </th>
                                        </>
                                    )}

                                    {showProducts && (
                                        <th className="text-center text-secondary fw-normal">
                                            <FaChevronRight />
                                        </th>
                                    )}
                                </tr>
                            </thead>

                            <tbody>
                                <tr
                                    className="table-primary"
                                    onClick={() =>
                                        handleSubReasonClick(selectedReason)
                                    }
                                    role="button"
                                >
                                    <td className="text-secondary">
                                        {selectedData.subReason}
                                    </td>

                                    {!showProducts && (
                                        <>
                                            <td className="text-center text-secondary">
                                                {selectedData.subShare}
                                            </td>

                                            <td className="text-center">
                                                <div className="small">
                                                    {selectedData.units} units
                                                </div>

                                                <small className="text-secondary">
                                                    {selectedData.amount}
                                                </small>
                                            </td>
                                        </>
                                    )}

                                    {showProducts && (
                                        <td className="text-center">
                                            <Button
                                                color="link"
                                                className="p-0 text-secondary"
                                                onClick={() =>
                                                    handleSubReasonClick(selectedReason)
                                                }
                                            >
                                                <FaChevronRight />
                                            </Button>
                                        </td>
                                    )}
                                </tr>
                            </tbody>
                        </Table>
                    </PerfectScrollbar>
                </Col>

                {/* COLUMN 3 - PRODUCTS */}
                {showProducts && (
                    <Col xs="12" md="6">
                        <PerfectScrollbar
                            options={{ suppressScrollX: true }}
                            style={{ maxHeight: "280px" }}
                        >
                            <Table
                                bordered={false}
                                className="mb-0 align-middle"
                                responsive
                            >
                                <thead className="table-light">
                                    <tr>
                                        <th className="text-secondary fw-normal">
                                            Product
                                        </th>

                                        <th className="text-secondary fw-normal text-center">
                                            Cancellations
                                        </th>

                                        <th className="text-secondary fw-normal text-center">
                                            % Share
                                        </th>

                                        <th className="text-center">
                                            <Button
                                                color="link"
                                                className="p-0 text-secondary"
                                                onClick={handleCloseProducts}
                                            >
                                                <FaTimes />
                                            </Button>
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {selectedData.products.map((product) => (
                                        <tr key={product.id}>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        width="35"
                                                        height="40"
                                                        className="rounded object-fit-contain"
                                                    />

                                                    <div className="overflow-hidden">
                                                        <div
                                                            className="text-primary small text-truncate"
                                                            title={product.name}
                                                        >
                                                            {product.name}
                                                        </div>

                                                        <small className="text-secondary">
                                                            <strong>SKU ID:</strong>{" "}
                                                            {product.sku}
                                                        </small>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="text-center">
                                                <div className="small">
                                                    {product.units} units
                                                </div>

                                                <small className="text-secondary">
                                                    {product.amount}
                                                </small>
                                            </td>

                                            <td className="text-center text-secondary small">
                                                {product.share}
                                            </td>

                                            <td></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </PerfectScrollbar>
                    </Col>
                )}

            </Row>
        </>
    );
};

export default PreDispatchCancellations;
