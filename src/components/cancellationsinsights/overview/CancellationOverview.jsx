
import React, { useState } from "react";

import {
    Container,
    TabContent,
    TabPane,
} from "reactstrap";

import ReturnsSummary from "./CancellationSummary";
import ReturnsTrend from "./CancellationTrend";

import { cancelData } from "../../../data/cancellationData";
import OverviewTabs from "./OverviewTabs";

const CancellationOverview = () => {

    const [activeTab, setActiveTab] = useState("summary");

    return (
        <Container className="py-3 px-3 mt-3">


            <OverviewTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            <TabContent activeTab={activeTab}>

                <TabPane tabId="summary">
                    <ReturnsSummary data={cancelData} />
                </TabPane>

                <TabPane tabId="trend">
                    <ReturnsTrend data={cancelData} />
                </TabPane>

            </TabContent>

        </Container>
    );
};

export default CancellationOverview;
