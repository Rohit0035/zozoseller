
import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Table,
    Button,
} from "reactstrap";

import {
    FaInfoCircle,
    FaChevronRight,
    FaTimes,
} from "react-icons/fa";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import ProImg from "../../assets/images/seller/pro-1.jpg";

const logisticsData = [
    {
        id: 1,
        reason: "Logistics Returns",
        share: "65.00%",
        units: 4,
        amount: "₹2,450",
        subReason: "Customer Not Available",
        subShare: "50.00%",
        products: [
            {
                id: 1,
                name: "ZIPRAVEL Urban Tech Backpack Waterproof Backpack",
                sku: "ZRPB326005A",
                units: 1,
                amount: "₹1,001",
                share: "25.00%",
                image: ProImg,
            },
            {
                id: 2,
                name: "ZIPRAVEL Flex Pro Duffle Bag Gym Duffel Bag",
                sku: "ZR GBS326004C",
                units: 1,
                amount: "₹402",
                share: "25.00%",
                image: ProImg,
            },
        ],
    },
    {
        id: 2,
        reason: "Logistics Returns",
        share: "35.00%",
        units: 2,
        amount: "₹1,250",
        subReason: "Delivery Failed / Customer Refused",
        subShare: "50.00%",
        products: [
            {
                id: 3,
                name: "ZIPRAVEL Black & Lime Green Gym Travel Duffel Bag",
                sku: "ZRGBS326006B",
                units: 1,
                amount: "₹598",
                share: "50.00%",
                image: ProImg,
            },
            {
                id: 4,
                name: "ZIPRAVEL Premium Travel Backpack",
                sku: "ZRPB326010A",
                units: 1,
                amount: "₹652",
                share: "50.00%",
                image: ProImg,
            },
        ],
    },
];

const PostDispatchCancellations = () => {
    const [showProducts, setShowProducts] = useState(false);
    const [selectedReason, setSelectedReason] = useState(1);

    const selectedData = logisticsData.find(
        (item) => item.id === selectedReason
    );

    const handleViewProducts = (id) => {
        setSelectedReason(id);
        setShowProducts(true);
    };

    const handleCloseProducts = () => {
        setShowProducts(false);
    };

    return (
        <>

            {/* HEADER */}
            <Row className="align-items-center mb-3">
                <Col>
                    <h6 className="mb-0 text-secondary">
                        Post Dispatch Cancellations (Logistics Returns)
                    </h6>
                </Col>

                <Col xs="auto">
                    <Button color="primary" size="sm">
                        Show all
                    </Button>
                </Col>
            </Row>

            {/* MAIN TABLE */}
            <Row className="g-0 border">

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
                        <Table className="mb-0 align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th className="text-secondary fw-normal">
                                        Reasons
                                    </th>

                                    {!showProducts && (
                                        <>
                                            <th className="text-secondary fw-normal text-center">
                                                % Share <FaInfoCircle className="text-primary" />
                                            </th>

                                            <th className="text-secondary fw-normal text-center">
                                                Cancellations
                                            </th>
                                        </>
                                    )}
                                </tr>
                            </thead>

                            <tbody>
                                {logisticsData.map((item) => (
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
                        <Table className="mb-0 align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th className="text-secondary fw-normal">
                                        Top Sub-reasons for Logistics Returns{" "}
                                        <FaInfoCircle className="text-primary" />
                                    </th>

                                    {!showProducts && (
                                        <>
                                            <th className="text-secondary fw-normal text-center">
                                                % Share <FaInfoCircle className="text-primary" />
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
                                    role="button"
                                    onClick={() =>
                                        handleViewProducts(selectedReason)
                                    }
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
                                            <FaChevronRight className="text-secondary" />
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
                            <Table className="mb-0 align-middle" responsive>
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

export default PostDispatchCancellations;
