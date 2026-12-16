
import React from "react";
import { Row, Col } from "reactstrap";
import { FiPackage } from "react-icons/fi";

const ReturnsHeader = () => {
    return (
        <Row className="mb-3">
            <Col xs="12">
                <div className="d-flex align-items-center gap-2 mb-2">
                    <FiPackage size={19} />

                    <h6 className="mb-0 fw-bold">
                        Returns Overview
                    </h6>
                </div>

                <p className="text-muted small mb-0">
                    Returns data takes minimum 30 days after sale to mature
                </p>
            </Col>
        </Row>
    );
};

export default ReturnsHeader;
