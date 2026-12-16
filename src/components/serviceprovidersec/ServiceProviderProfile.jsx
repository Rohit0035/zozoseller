
import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
    Breadcrumb,
    BreadcrumbItem,
} from "reactstrap";

import ServiceDetailsTab from "./ServiceDetailsTab";
import ServiceTypesTab from "./ServiceTypesTab";
import OverviewTab from "./OverviewTab";
import RatingsReviewsTab from "./RatingsReviewsTab";
import Logo from "../../assets/images/logo/logo.png"
import ServiceProviderDisclaimer from "./ServiceProviderDisclaimer";
import RequestQuoteModal from "./RequestQuoteModal";

const ServiceProviderProfile = () => {
    const [activeTab, setActiveTab] = useState("details");


    const [quoteModalOpen, setQuoteModalOpen] = useState(false);



    const provider = {
        name: "ZOZO KART",
        logo: "/images/genius-logo.png",
        rating: "5.0",
        reviews: "2118",
        startingPrice: "₹7999/month",
        offer: "Buy 2 months Get 1 month FREE",
        tags: [
            "Brand Protection",
            "Complete Account Management",
            "Performance Management",
        ],
        description:
            "Maximize your sales on ZOZO KART with our professional ZOZO KART account management services. Our team of experts will handle all aspects of your ZOZO KART account, including product listing optimization, keyword research, order fulfilment, customer service, and much more. With years of experience and a deep understanding of ZOZO KART's algorithm, we'll help you achieve higher visibility, increase sales, and grow your brand on the platform.",
    };

    const tabs = [
        { id: "details", label: "Service Details" },
        { id: "types", label: "Service Types" },
        { id: "overview", label: "Overview" },
        { id: "reviews", label: "Ratings & Reviews" },
    ];

    return (
        < >

            {/* Provider Header */}

            <Row>
                <Col md="12">
                    <Breadcrumb className='my-2'>
                        <BreadcrumbItem>
                            <h5>Partner Services</h5>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>
                            Account Management
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
            </Row>
            <div className="bg-light border-bottom py-4 px-2">

                <Row className="align-items-start g-3">

                    <Col xs="12" md="2" lg="2">
                        <div className="bg-white border rounded px-2 py-5 text-center">
                            <img
                                src={Logo}
                                alt={provider.name}
                                className="w-100"
                                style={{ maxHeight: "110px" }}
                            />
                        </div>
                    </Col>

                    <Col xs="12" md="10" lg="10">
                        <h5 className="fw-bold mb-1">
                            {provider.name}
                        </h5>

                        <div className="small text-secondary mb-2">
                            <span className="text-warning">★</span>{" "}
                            {provider.rating} ({provider.reviews})
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                            <small className="text-secondary">
                                Starts at{" "}
                                <strong className="text-dark">
                                    {provider.startingPrice}
                                </strong>
                            </small>

                            <Badge color="success" pill className="bg-success-subtle text-success">
                                {provider.offer}
                            </Badge>
                        </div>

                        <div className="d-flex flex-wrap gap-2 mb-3">
                            {provider.tags.map((tag, index) => (
                                <Badge
                                    key={index}
                                    color="light"
                                    className="border text-secondary fw-normal"
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </div>

                        <p className="small text-secondary mb-3">
                            {provider.description}
                        </p>

                        <Button color="primary" size="sm" onClick={() => setQuoteModalOpen(true)}
                        >
                            Request a Quote
                        </Button>
                    </Col>

                </Row>

            </div>

            {/* Tabs and Content */}
            <div className="py-3">

                <Nav pills className="border-bottom gap-2 mb-4">
                    {tabs.map((tab) => (
                        <NavItem key={tab.id}>
                            <NavLink
                                href="#"
                                active={activeTab === tab.id}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setActiveTab(tab.id);
                                }}
                                className={`rounded-0 px-3 py-1 small ${activeTab === tab.id
                                    ? "bg-primary text-white"
                                    : "text-secondary bg-transparent"
                                    }`}
                            >
                                {tab.label}
                            </NavLink>
                        </NavItem>
                    ))}
                </Nav>

                <TabContent activeTab={activeTab}>
                    <TabPane tabId="details">
                        <ServiceDetailsTab />
                    </TabPane>

                    <TabPane tabId="types">
                        <ServiceTypesTab />
                    </TabPane>

                    <TabPane tabId="overview">
                        <OverviewTab />
                    </TabPane>

                    <TabPane tabId="reviews">
                        <RatingsReviewsTab />
                    </TabPane>
                </TabContent>

            </div>


            <ServiceProviderDisclaimer />


            {/* Request Quote Modal */}
            <RequestQuoteModal
                isOpen={quoteModalOpen}
                toggle={() => setQuoteModalOpen(false)}
            />
        </>
    );
};

export default ServiceProviderProfile;
