
import React, { useState } from "react";
import { Row, Col, Button, Badge } from "reactstrap";
import PerfectScrollbar from "react-perfect-scrollbar";

import ProImg from "../../assets/images/seller/pro-1.jpg";
import { Link } from "react-router-dom";
import CancelViewOrderModel from "./CancelViewOrderModel";

const OrderProductList = ({ orders = [] }) => {

    const [isModalOpen, setIsModalOpen] = useState(false);


    return (
        <>
            <PerfectScrollbar
                className=""
                style={{ height: "400px" }}
                options={{
                    suppressScrollX: true,
                    wheelPropagation: false,
                }}
            >
                <div className="px-2">

                    {orders.length === 0 ? (
                        <div className="text-center text-muted py-5">
                            No cancelled orders found.
                        </div>
                    ) : (
                        orders.map((order) => (
                            <div
                                key={order.id}
                                className="border-bottom py-3"
                            >
                                <Row className="g-3">

                                    <Col xs="4" sm="3" md="2">
                                        <div className="p-2 border">
                                            <img
                                                src={ProImg}
                                                alt={order.product}
                                                width="75"
                                                height="75"
                                                className=" rounded-0 object-fit-contain w-100"
                                            />
                                        </div>

                                    </Col>

                                    <Col xs="8" sm="9" md="10">

                                        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                                            <Link to="https://www.zozokart.com/">
                                                <span
                                                    className="text-st small fw-semibold text-truncate d-inline-block"
                                                    style={{ maxWidth: '300px' }}
                                                >
                                                    {order.product}
                                                </span>
                                            </Link>
                                            <Badge
                                                color="light"
                                                className="text-secondary border fw-normal"
                                            >
                                                {order.cancellationType}
                                            </Badge>
                                        </div>

                                        <div className="text-secondary small mb-3">
                                            Cancelled on: {order.cancelledOn}

                                            <span className="ms-3">
                                                Type: {order.type}
                                            </span>
                                        </div>

                                        <Row className="g-3">

                                            <Col xs="12" sm="4" md="4">
                                                <div className="text-secondary small fw-semibold mb-2">
                                                    ORDER DETAIL
                                                </div>

                                                <div className="small text-secondary">
                                                    <div>
                                                        Item ID:
                                                        <span className="ms-2 text-dark">
                                                            {order.itemId}
                                                        </span>
                                                    </div>

                                                    <div>
                                                        FSN:
                                                        <span className="ms-2 text-dark">
                                                            {order.fsn}
                                                        </span>
                                                    </div>

                                                    <div>
                                                        SKU:
                                                        <span className="ms-2 text-dark">
                                                            {order.sku}
                                                        </span>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col xs="6" sm="4" md="4">
                                                <div className="text-secondary small fw-semibold mb-2">
                                                    PRICE & QTY
                                                </div>

                                                <div className="small text-secondary">
                                                    <div>
                                                        Quantity:
                                                        <span className="ms-2 text-dark">
                                                            {order.quantity} units
                                                        </span>
                                                    </div>

                                                    <div>
                                                        Total:
                                                        <span className="ms-2 text-dark">
                                                            Rs. {order.total}
                                                        </span>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col xs="12" sm="4" md="4">
                                                <div className="text-secondary small fw-semibold mb-2">
                                                    BUYER DETAILS
                                                </div>

                                                <div className="small text-dark">
                                                    <div>{order.buyer}</div>
                                                    <div>{order.location}</div>
                                                </div>
                                            </Col>

                                            <Col xs="12" sm="12" md="12">
                                                <div className="d-flex flex-wrap justify-content-md-end align-items-center gap-2 h-100">

                                                    <Button
                                                        onClick={() => setIsModalOpen(true)}
                                                        className="btn btn-primary btn-sm border-0"

                                                    >
                                                        View Details
                                                    </Button>

                                                    <Button
                                                        color="primary"
                                                        outline
                                                        size="sm"
                                                        onClick={() =>
                                                            alert(`Raise SS Ticket: ${order.itemId}`)
                                                        }
                                                    >
                                                        Raise SS Ticket
                                                    </Button>


                                                </div>
                                            </Col>

                                        </Row>
                                    </Col>
                                </Row>
                            </div>
                        ))
                    )}

                </div>
            </PerfectScrollbar>

            <CancelViewOrderModel
                isOpen={isModalOpen}
                toggle={() => setIsModalOpen(false)}
            />
        </>

    );
};

export default OrderProductList;
