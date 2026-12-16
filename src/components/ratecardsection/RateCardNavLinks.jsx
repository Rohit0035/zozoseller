
import React, { useState } from "react";
import {
    Row,
    Col,
    Card,
    CardBody,
    Nav,
    NavItem,
    NavLink,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import {
    FiPercent,
    FiDollarSign,
    FiTruck,
    FiCreditCard,
    FiRefreshCw,
    FiRotateCcw,
} from "react-icons/fi";

// Import section components
import Commission from "./Commission";
import FixedFee from "./FixedFee";
import ReverseShippingFee from "./ReverseShippingFee";
import CollectionFee from "./CollectionFee";
import CustomerRefundFee from "./CustomerRefundFee";
import ReplacementRequestFee from "./ReplacementRequestFee";

const RateCardNavLinks = () => {
    const [activeTab, setActiveTab] = useState("commission");

    const rateCardTabs = [
        {
            id: "commission",
            label: "Commission",
            icon: <FiPercent />,
            component: <Commission />,
        },
        {
            id: "fixedFee",
            label: "Fixed Fee",
            icon: <FiDollarSign />,
            component: <FixedFee />,
        },
        {
            id: "reverseShippingFee",
            label: "Reverse Shipping Fee",
            icon: <FiTruck />,
            component: <ReverseShippingFee />,
        },
        {
            id: "collectionFee",
            label: "Collection Fee",
            icon: <FiCreditCard />,
            component: <CollectionFee />,
        },
        {
            id: "returnChargesCustomerRefund",
            label: "Fee Applicable for Customer Refund",
            icon: <FiRefreshCw />,
            component: <CustomerRefundFee />,
        },
        {
            id: "returnChargesReplacement",
            label: "Fees Applicable on Customer Returns: Replacement Requests",
            icon: <FiRotateCcw />,
            component: <ReplacementRequestFee />,
        },
    ];

    const activeContent = rateCardTabs.find(
        (item) => item.id === activeTab
    );

    return (
        <Row className="g-3 align-items-stretch pb-4">

            {/* Left Navigation Card */}
            <Col xl={3} lg={4} md={4}>
                <Card
                    className="border "
                    style={{ height: "400px" }}
                >
                    <CardBody className="p-2 overflow-hidden">

                        <h6 className="fw-bold px-2 py-2 mb-2">
                            Rate Card Categories
                        </h6>

                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                                wheelPropagation: false,
                            }}
                            style={{ height: "calc(550px - 75px)" }}
                        >
                            <Nav vertical className="gap-1">
                                {rateCardTabs.map((item) => (
                                    <NavItem key={item.id}>
                                        <NavLink
                                            href="#"
                                            active={activeTab === item.id}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setActiveTab(item.id);
                                            }}
                                            className={`d-flex align-items-start gap-2 rounded small ${
                                                activeTab === item.id
                                                    ? "st-bg text-white"
                                                    : "text-dark"
                                            }`}
                                        >
                                            <span className="mt-1 flex-shrink-0">
                                                {item.icon}
                                            </span>

                                            <span>{item.label}</span>
                                        </NavLink>
                                    </NavItem>
                                ))}
                            </Nav>
                        </PerfectScrollbar>

                    </CardBody>
                </Card>
            </Col>

            {/* Right Content Card */}
            <Col xl={9} lg={8} md={8}>
                <Card
                    className="border"
                    style={{ height: "400px" }}
                >
                    <CardBody className="p-3 p-md-4 overflow-hidden">

                        <h5 className="fw-bold mb-3">
                            {activeContent?.label}
                        </h5>

                        <hr />

                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                                wheelPropagation: false,
                            }}
                            style={{ height: "calc(400px - 100px)" }}
                        >
                            {activeContent?.component}
                        </PerfectScrollbar>

                    </CardBody>
                </Card>
            </Col>

        </Row>
    );
};

export default RateCardNavLinks;
