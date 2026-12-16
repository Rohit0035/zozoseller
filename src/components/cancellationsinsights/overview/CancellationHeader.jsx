
import React from "react";
import { Row, Col } from "reactstrap";
import { FiPackage } from "react-icons/fi";

const CancellationHeader = () => {
    return (
        <Row className="mb-3">
            <Col xs="12">
                <div className="d-flex align-items-center gap-2 mb-2">
                    <FiPackage size={19} />

                    <h6 className="mb-0 fw-bold">
                        Cancellations Overview
                    </h6>
                </div>

                <p className="text-muted small mb-0">
                   Cancellation data takes 15 days after sale to settle.
                </p>
            </Col>
        </Row>
    );
};

export default CancellationHeader;
