
import React from "react";
import {
    Card,
    CardBody,
    Row,
    Col
} from "reactstrap";
import {
    FiInfo,
    FiChevronRight
} from "react-icons/fi";
import { Link } from "react-router-dom";

const PaymentStatus = () => {
    const payments = [
        {
            date: "Dec 07",
            amount: "₹0",
            prepaid: "₹0",
            postpaid: "₹-9,414",
        },
        {
            date: "Dec 09",
            amount: "₹0",
            prepaid: "₹0",
            postpaid: "₹0",
        },
        {
            date: "Dec 11",
            amount: "₹0",
            prepaid: "₹0",
            postpaid: "₹0",
        },
    ];

    return (
        <Row className="g-2">

            {payments.map((item, index) => (
                <Col lg={3} md={6} sm={6} key={index}>
                    <Link to="/payment-detail" className="text-decoration-none">
                        <Card className="h-100  rounded-3 st-light-bg bdr-left">
                            <CardBody className="p-3">

                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <span className="text-secondary small">
                                        Payment Estimate
                                    </span>

                                    <div className="d-flex align-items-center gap-2">
                                        <span className="bg-warning-subtle rounded px-2 small text-dark">
                                            for {item.date}
                                        </span>

                                        <Link
                                            to="/payment-summary"
                                            className="text-st text-decoration-none"
                                        >
                                            <FiChevronRight size={18} />
                                        </Link>
                                    </div>
                                </div>

                                <h5 className="fw-semibold mb-3">
                                    {item.amount}{" "}
                                    <FiInfo size={14} className="text-secondary" />
                                </h5>

                                <Row>
                                    <Col xs={6}>
                                        <div className="text-secondary small mb-1">
                                            Prepaid
                                        </div>
                                        <div className="small fw-medium">
                                            {item.prepaid}
                                        </div>
                                    </Col>

                                    <Col xs={6} className="text-end">
                                        <div className="text-secondary small mb-1">
                                            Postpaid{" "}
                                            <FiInfo size={14} className="text-secondary" />
                                        </div>
                                        <div
                                            className={`small fw-medium ${item.postpaid !== "₹0"
                                                ? "text-danger"
                                                : "text-dark"
                                                }`}
                                        >
                                            {item.postpaid}
                                        </div>
                                    </Col>
                                </Row>

                            </CardBody>
                        </Card>
                    </Link>

                </Col>
            ))}

            {/* Total Outstanding Amount */}
            <Col lg={3} md={6} sm={6}>
                <Link to="#" className="text-decoration-none">
                    <Card className="h-100 rounded-3 st-light-bg bdr-left">
                        <CardBody className="p-3">

                            <div className="text-secondary small mb-1">
                                Total Outstanding Amount
                            </div>

                            <h5 className="fw-semibold mb-2">
                                ₹-6,977
                            </h5>

                            <p className="text-secondary small mb-0">
                                New orders reflect within 2 days post dispatch.
                            </p>

                        </CardBody>
                    </Card>
                </Link>
            </Col>
        </Row>
    );
};

export default PaymentStatus;
