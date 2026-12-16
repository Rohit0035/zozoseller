import React from "react";
import {
  Row,
  Col,
  Card,
  CardBody,
  UncontrolledTooltip,
} from "reactstrap";

import { FiChevronRight, FiTrendingDown } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";

const GrowYourBusiness = () => {
  const services = [
    {
      title: "Business Loan",
      description:
        "Apply for a hassle-free business loan with competitive interest rates!",
      icon: <FiTrendingDown />,
      link: "/business-loan",
      features: [
        "Lowest interest rates",
        "Instant 2 mins sanction",
        "Low documentation",
      ],
      bg: "bg-warning-subtle",
      id: "businessLoanCard",
    },
    {
      title: "Account Management Service",
      description:
        "Get help from experts in managing and growing your account!",
      icon: <FaRupeeSign />,
      link: "/service-provider",
      features: ["Starts at just ₹ 1,999/month"],
      bg: "bg-primary-subtle",
    },
  ];

  return (
    <div className="container">
      <h6 className="mb-3 fw-bold">Grow your Business</h6>

      <Row className="g-3">
        {services.map((item, index) => (
          <Col md="6" key={index}>
            <Card
              tag="a"
              href={item.link}
              id={item.id}
              className={`h-100 border-0 rounded-3 text-dark text-decoration-none ${item.bg}`}
            >
              <CardBody className="p-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <h6 className="mb-0">{item.title}</h6>
                  <FiChevronRight size={18} />
                </div>

                <p className="small mb-2">
                  {item.description}
                </p>

                <div className="d-flex flex-wrap gap-2">
                  {item.features.map((feature, i) => (
                    <span
                      key={i}
                      className="bg-white rounded px-2 py-1 small"
                    >
                      {i === 0 && (
                        <span className="me-1">{item.icon}</span>
                      )}
                      {feature}
                    </span>
                  ))}
                </div>
              </CardBody>
            </Card>

            {item.id === "businessLoanCard" && (
              <UncontrolledTooltip
                placement="top"
                target="businessLoanCard"
                trigger="hover focus"
              >
               need to link this business loan, in FK is not showing any page here.
              </UncontrolledTooltip>
            )}
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default GrowYourBusiness;