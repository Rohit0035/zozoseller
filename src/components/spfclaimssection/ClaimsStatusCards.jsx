
import React from "react";
import { Row, Col, Card, CardBody } from "reactstrap";

const ClaimsStatusCards = ({
    activeTab,
    data,
    selectedStatus,
    setSelectedStatus,
}) => {
    const statuses =
        activeTab === "nfeb"
            ? [
                "Awaiting your Response",
                "Processing",
                "Approved",
                "Closed for No Response",
                "Not Approved",
            ]
            : [
                "FBF Orders",
                "Shipment Lost",
                "FBF Inventory",
            ];

    return (
        <Row className="g-2 mt-2 mb-3">
            {statuses.map((status) => {
                const count = data.filter(
                    (item) => item.status === status
                ).length;

                const active = selectedStatus === status;

                return (
                    <Col xs="auto" key={`${activeTab}-${status}`}>
                        <Card
                            role="button"
                            onClick={() =>
                                setSelectedStatus(active ? "All" : status)
                            }
                            className={`h-100 rounded-3 st-light-bg bdr-left shadow-sm ${active
                                    ? "border-primary bg-warning-subtle"
                                    : ""
                                }`}
                            style={{ cursor: "pointer" }}
                        >
                            <CardBody className="px-3 py-2">
                                <h5 className="mb-1 fw-normal">{count}</h5>
                                <small>{status}</small>
                            </CardBody>
                        </Card>
                    </Col>
                );
            })}
        </Row>
    );
};

export default ClaimsStatusCards;
