import React from "react";
import { Row, Col, Card, CardBody, Badge } from "reactstrap";
import { FaRupeeSign, FaPercent } from "react-icons/fa";
import { FiClock, FiChevronRight } from "react-icons/fi";

const HelpfulLinks = () => {
  const links = [
    {
      title: "Earnings Summary",
      description:
        "Check your earnings and expenses for any particular time period",
      icon: <FaRupeeSign />,
      isNew: true,
      link: "/earning-summary",
    },
    {
      title: "Rate Card",
      description:
        "Check rate cards to understand the marketplace fee structure for orders and other services",
      icon: <FaPercent />,
      link: "/rate-card",
    },
    {
      title: "Payment Schedule",
      description:
        "Know more about when to expect payments for different orders",
      icon: <FiClock />,
      link: "/payment-schedule",
    },
  ];

  return (
    <div className="container">
      <h6 className="mb-3 fw-bold">Helpful Links</h6>

      <Row className="g-3">
        {links.map((item, index) => (
          <Col md="4" key={index}>
            <Card
              tag="a"
              href={item.link}
              className="h-100 text-decoration-none text-dark rounded-3 st-light-bg bdr-left"
            >
              <CardBody className="p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    {item.icon}

                    <span className="fw-semibold small">
                      {item.title}
                    </span>

                    {item.isNew && (
                      <Badge color="primary" pill>
                        New
                      </Badge>
                    )}
                  </div>

                  <FiChevronRight size={18} />
                </div>

                <p className="small mb-0">
                  {item.description}
                </p>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default HelpfulLinks;