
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
    FiCreditCard,
    FiPackage,
    FiRefreshCw,
    FiFileText,
    FiShield,
    FiBookOpen,
    FiUser,
    FiAlertCircle,
    FiEye,
    FiBox,
} from "react-icons/fi";

// More Help Components
import LessOrNoPayment from "./LessOrNoPayment";
import MyTicketsCard from "./MyTicketsCard";
import PaymentCycle from "./PaymentCycle";
import OutOfStockOrder from "./OutOfStockOrder";
import RateCardOverview from "./RateCardOverview";
import BankKycIssues from "./BankKycIssues";
import PaymentReports from "./PaymentReports";
import AccountManager from "./AccountManager";

// Express Support Components
import BlockedListings from "./BlockedListings";
import ProductsNotVisible from "./ProductsNotVisible";
import ProductsOutOfStock from "./ProductsOutOfStock";

const PaymentScheduleNavLinks = () => {

    const [activeTab, setActiveTab] = useState("lessPayment");

    const moreHelpTopics = [
        {
            id: "lessPayment",
            label: "I have received less or no payment for an order",
            icon: <FiCreditCard />,
            component: <LessOrNoPayment />,
        },
        {
            id: "paymentCycle",
            label: "I have not received any payment for the payment cycle",
            icon: <FiRefreshCw />,
            component: <PaymentCycle />,
        },
        {
            id: "outOfStockOrder",
            label: "I have received an order when my listing is out of stock",
            icon: <FiPackage />,
            component: <OutOfStockOrder />,
        },
        {
            id: "rateCardOverview",
            label: "Overview on rate card, marketplace fee and payment cycle",
            icon: <FiFileText />,
            component: <RateCardOverview />,
        },
        {
            id: "bankKyc",
            label: "I have issues related to my bank account / KYC verification",
            icon: <FiShield />,
            component: <BankKycIssues />,
        },
        {
            id: "paymentReports",
            label: "A guide to payment reports and fee transparency",
            icon: <FiBookOpen />,
            component: <PaymentReports />,
        },
        {
            id: "accountManager",
            label: "I have queries regarding the account manager",
            icon: <FiUser />,
            component: <AccountManager />,
        },
    ];

    const expressSupportTopics = [
        {
            id: "blockedListings",
            label: "I want to know why my listings are showing blocked or inactive",
            icon: <FiAlertCircle />,
            component: <BlockedListings />,
        },
        {
            id: "productsNotVisible",
            label: "My products are not visible in the buyer portal",
            icon: <FiEye />,
            component: <ProductsNotVisible />,
        },
        {
            id: "productsOutOfStock",
            label: "My products are showing out of stock in buyer portal",
            icon: <FiBox />,
            component: <ProductsOutOfStock />,
        },
    ];

    const allTopics = [
        ...moreHelpTopics,
        ...expressSupportTopics,
    ];

    const activeContent = allTopics.find(
        (item) => item.id === activeTab
    );

    const renderNavItems = (topics) => (
        <Nav vertical className="gap-1">
            {topics.map((item) => (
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
                        {/* <span className="mt-1 flex-shrink-0">
                            {item.icon}
                        </span> */}

                        <span className="small">{item.label}</span>
                    </NavLink>
                </NavItem>
            ))}
        </Nav>
    );

    return (
        <Row className="g-3 align-items-stretch">

          

            {/* left Content */}
            <Col xl={8} lg={8} md={8}>
                <Card
                    className="border h-100"
                    style={{ height: "550px" }}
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
                            style={{ height: "calc(550px - 100px)" }}
                        >
                            {activeContent?.component}
                        </PerfectScrollbar>

                    </CardBody>
                </Card>
            </Col>

              {/* right Navigation */}
            <Col xl={4} lg={4} md={4}>
                <Card
                    className="border h-100"
                    style={{ height: "550px" }}
                >
                    <CardBody className="p-2 overflow-hidden">

                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                                wheelPropagation: false,
                            }}
                            style={{ height: "520px" }}
                        >

                            {/* ticket card */}
                            <MyTicketsCard/>

                            {/* More Help Topics */}
                            <h6 className="fw-bold px-2 py-2 mb-2">
                                More Help Topics
                            </h6>

                            {renderNavItems(moreHelpTopics)}

                            <hr className="my-3" />

                            {/* Express Support */}
                            <div className="d-flex align-items-center justify-content-between px-2 mb-2">
                                <h6 className="fw-bold mb-0">
                                    Express Support
                                </h6>

                                <span className="badge bg-success-subtle text-success">
                                    Response within 4hr
                                </span>
                            </div>

                            {renderNavItems(expressSupportTopics)}

                        </PerfectScrollbar>

                    </CardBody>
                </Card>
            </Col>

        </Row>
    );
};

export default PaymentScheduleNavLinks;
