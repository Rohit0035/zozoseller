
import React from "react";
import {
    Row,
    Col,
    Card,
    CardBody,
} from "reactstrap";

const OverviewTab = () => {
    return (
        <div>
            <h6 className="fw-semibold mb-3">Company Overview</h6>

            <Row className="g-3">
                <Col lg="8">
                    <Card className="shadow-sm h-100">
                        <CardBody>
                            <h6 className="fw-semibold">
                                About ZOZO KART
                            </h6>

                            <p className="text-secondary small">
                                ZOZO KART provides professional
                                marketplace account management services.
                                Our team helps sellers improve their
                                marketplace presence through product
                                listing optimization, campaign management,
                                account performance and brand protection.
                            </p>

                            <h6 className="fw-semibold mt-4">
                                Our Services
                            </h6>

                            <ul className="small text-secondary mb-0">
                                <li>Complete Account Management</li>
                                <li>Campaign Management</li>
                                <li>Performance Management</li>
                                <li>Brand Protection</li>
                                <li>Product Listing Optimization</li>
                            </ul>
                        </CardBody>
                    </Card>
                </Col>

                <Col lg="4">
                    <Card className="shadow-sm h-100">
                        <CardBody>
                            <h6 className="fw-semibold mb-3">
                                Company Information
                            </h6>

                            <div className="mb-3">
                                <small className="text-secondary">
                                    Company Name
                                </small>
                                <div className="small fw-semibold">
                                    ZOZO KART
                                </div>
                            </div>

                            <div className="mb-3">
                                <small className="text-secondary">
                                    Experience
                                </small>
                                <div className="small fw-semibold">
                                    5+ Years
                                </div>
                            </div>

                            <div className="mb-3">
                                <small className="text-secondary">
                                    Service Location
                                </small>
                                <div className="small fw-semibold">
                                    Pan India
                                </div>
                            </div>

                            <div>
                                <small className="text-secondary">
                                    Industry
                                </small>
                                <div className="small fw-semibold">
                                    E-commerce Services
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default OverviewTab;
