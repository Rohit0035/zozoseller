
import React from "react";
import {
  Row,
  Col,
  Card,
  CardBody,
  UncontrolledTooltip
} from "reactstrap";

import {
  FaShoppingCart,
  FaBoxes,
  FaChartLine,
  FaClipboardList,
  FaStore,
  FaEye,
  FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";


const StatCard = ({
  title,
  value,
  tooltip,
  icon: Icon,
  id,
  color,
  lightBg,
  note,
  link,
  page,
  linkText = "View Details"
}) => {
  const linkTooltipId = `${id}-link-tooltip`;

  return (
    <Card
      className="h-100 shadow-sm mb-2 bg-light border-0"
      style={{
        borderRight: `2px solid ${color}`
      }}
    >
      <CardBody className="p-3">

        <div className="d-flex justify-content-between align-items-center">

          <div>
            <h6
              className="text-uppercase fw-semibold text-secondary mb-2"
              style={{
                fontSize: "12px",
                letterSpacing: "0.6px"
              }}
            >
              {title}
            </h6>

            <h2
              className="fw-bold mb-2"
              style={{
                color: "#183B65",
                fontSize: "24px",
                lineHeight: "1.3"
              }}
            >
              {value ?? 0}
            </h2>
          </div>

          <div
            id={id}
            className="rounded-3 d-flex align-items-center justify-content-center"
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: lightBg,
              color: color,
              fontSize: "21px",
              cursor: "pointer",
              flexShrink: 0
            }}
          >
            <Icon />
          </div>

          <UncontrolledTooltip placement="top" target={id}>
            {tooltip}
          </UncontrolledTooltip>

        </div>

        {note && (
          <p
            className="text-muted small mb-2"
            style={{
              fontSize: "10px",
              lineHeight: "1.5"
            }}
          >
            {note}
          </p>
        )}

        {link && (
          <div className="border-top pt-2 mt-2">

            <Link
              id={linkTooltipId}
              to={link}
              className="text-st text-decoration-none small fw-semibold d-inline-flex align-items-center gap-2"
            >
              {linkText}
              <FaArrowRight size={10} />
            </Link>

            {page && (
              <UncontrolledTooltip
                placement="top"
                target={linkTooltipId}
              >
                {page}
              </UncontrolledTooltip>
            )}

          </div>
        )}

      </CardBody>
    </Card>
  );
};


const StatsCards = ({ dashboardData }) => {

  const stats = [
    {
      id: "impressions",
      icon: FaEye,
      tooltip: "Total product impressions",
      title: "Impressions",
      value: 1250,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Your product visibility and traffic.",
      link: "#",
      linkText: "View Traffic Report",
      page: "Note-Link to Growth Traffic report tab"
    },
    {
      id: "todayOrders",
      icon: FaShoppingCart,
      tooltip: "Today's orders",
      title: "Today's Orders",
      value: dashboardData?.todayOrders,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Track orders received today.",
      link: "/activeorder",
      linkText: "View Orders"
    },
    {
      id: "unitsTooltip",
      icon: FaBoxes,
      tooltip: "Total units sold",
      title: "Units Sold",
      value: dashboardData?.unitsSold,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Check the total number of units sold.",
      link: "#",
      linkText: "View Sales",
      page: "Note-Link to Growth sales report tab"
    },
    {
      id: "salesTooltip",
      icon: FaChartLine,
      tooltip: "Total revenue from sales",
      title: "Sales",
      value: dashboardData?.sales,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Review overall sales performance.",
      link: "/payments-overview",
      linkText: "View Sales Report"
    },
    {
      id: "ordersTooltip",
      icon: FaClipboardList,
      tooltip: "Number of new orders",
      title: "New Orders",
      value: dashboardData?.newOrders,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Orders waiting for processing.",
      link: "/activeorder",
      linkText: "Process Orders"
    },
    {
      id: "listingsTooltip",
      icon: FaStore,
      tooltip: "Currently active listings",
      title: "Active Listings",
      value: dashboardData?.activeListings,
      color: "#073B8A",
      lightBg: "#EAF1FC",
      note: "Monitor currently active products.",
      link: "/listing",
      linkText: "Manage Listings"
    }
  ];

  return (
    <div className="mt-4">

      <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-6 g-2">

        {stats.map((item) => (
          <Col key={item.id} className="mb-2">

            <StatCard
              {...item}
            />

          </Col>
        ))}

      </Row>

    </div>
  );
};

export default StatsCards;
