
import React, { useState } from "react";

import {
    Container,
    TabContent,
    TabPane,
} from "reactstrap";

import ReturnsHeader from "./ReturnsHeader";
import ReturnsTabs from "./ReturnsTabs";
import ReturnsSummary from "./ReturnsSummary";
import ReturnsTrend from "./ReturnsTrend";

import { returnsData } from "../../data/returnsData";

const ReturnsOverview = () => {

    const [activeTab, setActiveTab] = useState("summary");

    return (
        <Container className="py-3 px-3 mt-3">

            <ReturnsHeader />

            <ReturnsTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            <TabContent activeTab={activeTab}>

                <TabPane tabId="summary">
                    <ReturnsSummary data={returnsData} />
                </TabPane>

                <TabPane tabId="trend">
                    <ReturnsTrend data={returnsData} />
                </TabPane>

            </TabContent>

        </Container>
    );
};

export default ReturnsOverview;
