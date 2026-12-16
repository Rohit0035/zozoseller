
import React, { useState } from "react";

import {
    Row,
    Col,
    Button,
} from "reactstrap";

import { FiInfo } from "react-icons/fi";

import ReasonWiseTable from "./ReasonWiseTable";

import {
    reasonWiseData,
} from "../../data/reasonWiseData";

const ReasonWiseBreakup = ({ data = reasonWiseData }) => {


    const [selectedReason, setSelectedReason] = useState(null);

    const [showAll, setShowAll] = useState(false);


    const reasons = data.reasons || [];

    const activeReason =
        reasons.find(
            (item) => item.id === selectedReason?.id
        ) || reasons[0];

    const subReasons = activeReason?.subReasons || [];

    const hasReturns = data.totalReturns > 0;

    return (
        <div className="w-100">

            {/* Section Header */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">

                <div className="d-flex align-items-center gap-2">
                    <span className="small text-secondary">
                        Reason wise breakup
                    </span>
                </div>

                <Button
                    color="primary"
                    size="sm"
                    onClick={() => setShowAll(!showAll)}
                    disabled={!hasReturns}
                >
                    {showAll ? "Show less" : "Show all"}
                </Button>

            </div>

            {/* Two Column Layout */}
            <Row className="g-0">

                {/* Left - Top Reasons */}
                <Col lg="6" xs="12">

                    <ReasonWiseTable
                        title={
                            <>
                                Top Reasons{" "}

                            </>
                        }
                        rows={reasons}
                        totalReturns={data.totalReturns}
                        totalRefunds={data.totalRefunds}
                        showAll={showAll}
                        onSelect={setSelectedReason}
                        selectedId={activeReason?.id}
                    />

                </Col>

                {/* Right - Top Sub Reasons */}
                <Col lg="6" xs="12">

                    <ReasonWiseTable
                        title="Return Reasons"
                        rows={reasonWiseData.reasons}
                        totalReturns={reasonWiseData.totalReturns}
                        showAll={showAll}
                        selectedReason={selectedReason}
                        onSelect={setSelectedReason}
                        subReasons={reasonWiseData.subReasons}
                    />



                </Col>

            </Row>

        </div>
    );
};

export default ReasonWiseBreakup;
