
import React, { useState } from "react";
import {
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
    Container,
    Row,
    Col
} from "reactstrap";
import CancellationSummary from "./CancellationSummary";
import CancellationTrend from "./CancellationTrend";
import { returnsData } from "../../../data/returnsData";
import CancellationStatsCard from "../CancellationStatsCard";

const OverviewTabs = ({ }) => {
    const [activeTab, setActiveTab] = useState("summary");

    return (
        <>

            <Container className="py-3mt-3">
                <Nav pills className="mb-3 small">
                    <NavItem>
                        <NavLink
                            href="#"
                            active={activeTab === "summary"}
                            onClick={(e) => {
                                e.preventDefault();
                                setActiveTab("summary");
                            }}
                            className="small"
                        >
                            Summary
                        </NavLink>
                    </NavItem>

                    <NavItem>
                        <NavLink
                            href="#"
                            active={activeTab === "trend"}
                            onClick={(e) => {
                                e.preventDefault();
                                setActiveTab("trend");
                            }}
                            className="small"
                        >
                            Trend
                        </NavLink>
                    </NavItem>
                </Nav>

                <Row className="mb-3">
                    <Col md="4">
                        <CancellationStatsCard />
                    </Col>
                </Row>

                <TabContent activeTab={activeTab}>

                    <TabPane tabId="summary">
                        <CancellationSummary data={returnsData} />
                    </TabPane>

                    <TabPane tabId="trend">
                        <CancellationTrend data={returnsData} />
                    </TabPane>

                </TabContent>
            </Container>
        </>
    );
};

export default OverviewTabs;
