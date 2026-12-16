
import React from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Button
} from "reactstrap";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import erningimg from "../../assets/images/common/earning-g.jpg"

const EarningsSummary = ({ chartImage, onClick }) => {
  return (

    <Card className="rounded-4 bg-light mb-3 border-0">
      <CardBody className="p-3">
        <Row className="align-items-center g-3">
                    <Col md={4}>
            <div className="bg-white rounded-3 p-2">
              <img
                src={erningimg}
                alt="Earnings Summary Chart"
                className="img-fluid w-100 rounded-2"
              />
            </div>
          </Col>
          <Col md={8}>
            <div className="ps-md-3">
              <h5 className="fw-semibold text-dark mb-2">
                Introducing Earnings Summary
              </h5>

              <p className="text-dark mb-3">
                Check your earnings and expenses for any time period!
              </p>

              <Link
                className="btn btn-primary btn-sm border rounded-3 text-white fw-semibold d-inline-flex align-items-center gap-2"
                to="/earning-summary"
              >
                Earnings Summary
                <FiChevronRight size={18} />
              </Link>
            </div>
          </Col>

        </Row>
      </CardBody>
    </Card>
  );
};

export default EarningsSummary;
