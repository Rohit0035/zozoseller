
import React, { useState } from "react";
import {
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
} from "reactstrap";
import RequestQuoteModal from "./RequestQuoteModal";

const ServiceTypesTab = () => {
    const services = [
        {
            id: 1,
            name: "Complete Account Management",
            price: "₹10,000",
            period: "Monthly",
            description:
                "Sell products online and reach out to millions of customers with Flipkart India services. We handle your Flipkart Account, including listing, editing, returns, order processing, inventory operation etc.",
            features: [
                "Product Listing",
                "Account Management",
                "Order Processing",
            ],
        },
        {
            id: 2,
            name: "Performance Management",
            price: "₹8,000",
            period: "Monthly",
            description:
                "We Manage Seller's Performance in Flipkart to grow their seller account and boost their sales and become a Star seller.",
            features: [
                "Performance Monitoring",
                "Account Growth",
            ],
        },
        {
            id: 3,
            name: "Brand Protection",
            price: "₹7,000",
            period: "Monthly",
            description:
                "With our brand protection services, you can maintain brand authenticity, enhance customer trust and protect your sales and reputation on Flipkart.",
            features: [
                "Brand Monitoring",
                "Brand Protection",
            ],
        },
    ];

        const [quoteModalOpen, setQuoteModalOpen] = useState(false);
    
    return (
        <>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <h6 className="fw-semibold mb-0">Service Types</h6>

                <Badge color="success" className="bg-success-subtle text-success">
                    Buy 2 Months Get 1 Month FREE
                </Badge>
            </div>

            <Row className="g-3">
                {services.map((service) => (
                    <Col xs="12" md="6" lg="6" key={service.id}>
                        <Card className="h-100 shadow-sm">
                            <CardBody className="p-3">

                                <Badge
                                    color="light"
                                    className="border text-secondary fw-normal mb-2"
                                >
                                    {service.name}
                                </Badge>

                                <div className="small text-secondary mb-3">
                                    ⭐ 5.0 (2118)
                                </div>

                                <h5 className="fw-bold mb-0">
                                    {service.price}
                                </h5>

                                <small className="text-secondary">
                                    {service.period}
                                </small>

                                <p className="small text-secondary mt-3 mb-3">
                                    {service.description}
                                </p>

                                <div className="d-flex flex-wrap gap-2 mb-3">
                                    {service.features.map((feature, index) => (
                                        <Badge
                                            key={index}
                                            color="light"
                                            className="border text-secondary fw-normal"
                                        >
                                            {feature}
                                        </Badge>
                                    ))}
                                </div>

                                <hr className="my-2" />

                                <div className="d-flex justify-content-between align-items-center">
                                    <small className="text-secondary">
                                        Price (including taxes)
                                    </small>

                                    <small className="fw-semibold text-danger">
                                        {service.price}
                                    </small>
                                </div>

                                <div className="text-end mt-3">
                                    <Button color="primary" size="sm" onClick={() => setQuoteModalOpen(true)}>
                                        Request a Quote
                                    </Button>
                                </div>

                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Request Quote Modal */}
            <RequestQuoteModal
                isOpen={quoteModalOpen}
                toggle={() => setQuoteModalOpen(false)}
            />
        </>
    );
};

export default ServiceTypesTab;
