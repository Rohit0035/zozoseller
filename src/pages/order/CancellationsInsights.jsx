
import React, { useState } from "react";
import {
    Breadcrumb,
    BreadcrumbItem,
    Card,
    CardBody,
    Col,
    Nav,
    NavItem,
    NavLink,
    Row,
    TabContent,
    TabPane
} from "reactstrap";
import classnames from "classnames";
import CancellationsOverview from "../../components/cancellationsinsights/CancellationsOverview";
import CancelledShipments from "../../components/cancellationsinsights/CancelledShipments";
import Fines from "../../components/cancellationsinsights/Fines";

const CancellationsInsights = () => {
    const [activeTab, setActiveTab] = useState("overview");

    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    return (
        <>
            <Row className="align-items-center">
                <Col md="6">
                    <Breadcrumb className="my-2">
                        <BreadcrumbItem>
                            <h5 className="mb-0">
                                Cancellations Insights
                            </h5>
                        </BreadcrumbItem>

                        <BreadcrumbItem active>
                            Orders
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
            </Row>

            <Row>
                <Col md="12">
                    <Nav tabs className="small">
                        <NavItem>
                            <NavLink
                                className={classnames({
                                    active: activeTab === "overview"
                                })}
                                onClick={() => toggle("overview")}
                                style={{ cursor: "pointer" }}
                            >
                                Cancellations Overview
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink
                                className={classnames({
                                    active: activeTab === "cancelledShipments"
                                })}
                                onClick={() => toggle("cancelledShipments")}
                                style={{ cursor: "pointer" }}
                            >
                                Cancelled Shipments
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink
                                className={classnames({
                                    active: activeTab === "fines"
                                })}
                                onClick={() => toggle("fines")}
                                style={{ cursor: "pointer" }}
                            >
                                Fines
                            </NavLink>
                        </NavItem>
                    </Nav>

                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="overview">
                            <CancellationsOverview />
                        </TabPane>

                        <TabPane tabId="cancelledShipments">
                            <CancelledShipments />
                        </TabPane>

                        <TabPane tabId="fines">
                            <Fines />
                        </TabPane>
                    </TabContent>
                </Col>
            </Row>
        </>
    );
};

export default CancellationsInsights;
