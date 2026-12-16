
import React, { useState } from "react";
import {
    Breadcrumb,
    BreadcrumbItem,
    Col,
    Nav,
    NavItem,
    NavLink,
    Row,
    TabContent,
    TabPane,
} from "reactstrap";
import PreDispatchCancellations from "./overview/PreDispatchCancellations";
import PostDispatchCancellations from "./overview/PostDispatchCancellations";
import SalesPeriod from "./overview/SalesPeriod";
import SelectFilters from "./overview/SelectFilters";

const ReasonWiseBreakupCancellation = () => {
    const [activeTab, setActiveTab] = useState("1");

    return (

        <div>
            <Row>
                <Col md="6">
                    <Breadcrumb className='my-2'>
                        <BreadcrumbItem>
                            <h5>Reason Wise Breakup</h5>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>
                            Order
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
            </Row>
            <Row>
                <Col md="6">
                    <SalesPeriod />
                </Col>
                <Col md="6">
                    <SelectFilters />
                </Col>
            </Row>
            <Nav tabs className="gap-2 mb-3 small">
                <NavItem>
                    <NavLink
                        active={activeTab === "1"}
                        onClick={() => setActiveTab("1")}
                        style={{ cursor: "pointer" }}
                    >
                        Pre Dispatch Cancellations
                    </NavLink>
                </NavItem>

                <NavItem>
                    <NavLink
                        active={activeTab === "2"}
                        onClick={() => setActiveTab("2")}
                        style={{ cursor: "pointer" }}
                    >
                        Post Dispatch Cancellations (Logistics Returns)
                    </NavLink>
                </NavItem>
            </Nav>

            <TabContent activeTab={activeTab}>
                <TabPane tabId="1">
                    <PreDispatchCancellations />
                </TabPane>
                <TabPane tabId="2">
                    <PostDispatchCancellations />
                </TabPane>
            </TabContent>
        </div>
    );
};

export default ReasonWiseBreakupCancellation;