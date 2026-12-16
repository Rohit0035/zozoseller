
import React from "react";
import { Card, CardBody, Row, Col } from "reactstrap";

const CancellationStatsCard = ({
  shippedUnits = 41,
  cancellationUnits = 0,
  cancellationPercentage = 0,
}) => {
  return (
    <Card
      className="rounded-4 bg-light border"
    >
      <CardBody className="px-3 py-3">
        <Row>
          <Col xs="6">
            <div className="text-secondary small mb-1">
              Shipped Units
            </div>
            <div className="fs-6 fw-medium text-dark">
              {shippedUnits}
            </div>
          </Col>

          <Col xs="6">
            <div className="text-secondary small mb-1">
              Seller Cancellation
            </div>
            <div className="fs-6 fw-medium text-dark">
              {cancellationUnits} units ({cancellationPercentage}%)
            </div>
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default CancellationStatsCard;
