
import React from "react";
import {
  Modal,
  ModalBody,
  Button,
  Badge,
  Row,
  Col,
} from "reactstrap";

import { FiX } from "react-icons/fi";
import PerfectScrollbar from "react-perfect-scrollbar";

import ProImg from "../../assets/images/seller/pro-1.jpg";

import "react-perfect-scrollbar/dist/css/styles.css";

const CancelViewOrderModel = ({ isOpen, toggle }) => {
  const timeline = [
    { label: "Created", date: "Nov 18, 2026", completed: true },
    { label: "Approved", date: "Nov 18, 2026", completed: true },
    { label: "Packed", date: "Nov 18, 2026", completed: true },
    { label: "Dispatched", date: "Nov 18, 2026", completed: true },
    { label: "Picked", date: "Nov 18, 2026", completed: true },
    { label: "Cancelled", date: "Nov 24, 2026", completed: false },
  ];

  const labelStyle = {
    display: "inline-block",
    width: "140px",
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      centered
      size="xl"
      backdrop="static"
      style={{ maxWidth: "80%", width: "80%" }}
    >
      {/* Close Icon */}
      <div
        className="position-absolute"
        style={{
          right: "-27px",
          top: "-8px",
          zIndex: 10,
          cursor: "pointer",
        }}
        onClick={toggle}
      >
        <FiX size={22} color="#fff" />
      </div>

      <ModalBody
        className="p-2"
        style={{
          height: "calc(90vh - 55px)",
          overflow: "hidden",
        }}
      >
        <PerfectScrollbar
          options={{
            suppressScrollX: true,
            wheelPropagation: false,
          }}
          style={{ height: "100%" }}
        >
          {/* Product Image */}
          <div className="d-flex align-items-center p-3">
            <img
              src={ProImg}
              alt="Product"
              className="img-fluid"
              style={{
                width: "180px",
                height: "150px",
                objectFit: "contain",
              }}
            />
          </div>

          {/* Product Information */}
          <div className="px-2 pb-2">
            <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-primary text-decoration-none"
              >
                ZIPRAVEL Unisex Black & Yellow Printed Sports Duffel
                Bag with Strap Gym Duffel Bag, Yellow ZRGBS326002B
              </a>

              <Badge color="light" className="text-secondary fw-normal">
                Courier Return
              </Badge>
            </div>

            <Row className="mb-1">
              <Col md="4">
                <span className="text-secondary">Order date:</span>{" "}
                Nov 18, 2026
              </Col>

              <Col md="4">
                <span className="text-secondary">Cancelled on:</span>{" "}
                Nov 24, 2026
              </Col>
            </Row>

            <div>
              <strong>Type:</strong> Cancelled by marketplace
              (Orc Validated With Customer)
            </div>
          </div>

          {/* Order Details */}
          <Row className="mx-0 py-3 border-bottom">
            <Col md="4" xs="12" className="mb-3 mb-md-0">
              <div className="mb-3 fw-semibold">ORDER DETAIL</div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  Item ID
                </span>
                439182298563121100
              </div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  FSN
                </span>
                DFBHS3QEZHZQAP6N
              </div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  SKU
                </span>
                ZRGBS326002B
              </div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  Order ID
                </span>
                OD439182298563121100
              </div>
            </Col>

            <Col md="4" xs="12">
              <div className="mb-3 fw-semibold">PRICE & QTY</div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  Quantity
                </span>
                1 units
              </div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  Total
                </span>
                Value: 392 /-
              </div>

              <div className="mb-2">
                <span className="text-secondary" style={labelStyle}>
                  Shipping & Handling
                </span>
                0 /-
              </div>

              <div className="fw-semibold">
                Rs. 392 /- each
              </div>

              <div className="mt-3 text-secondary">
                Payment Type: COD
              </div>
            </Col>
          </Row>

          {/* Buyer Details */}
          <Row className="mx-0 border-bottom">
            <Col md="4" xs="12" className="p-3 border-end">
              <div className="text-secondary mb-3">
                BUYER DETAILS
              </div>

              <PerfectScrollbar
                options={{ suppressScrollX: false }}
                style={{ height: "100px" }}
              >
                <strong>Subhash Bane</strong>

                <div style={{ whiteSpace: "pre-line" }}>
                  Jethi hospital ke pas grp f4 block
                  {"\n"}Ghamapur
                  {"\n"}Jabalpur Madhya Pradesh - 482001
                </div>
              </PerfectScrollbar>
            </Col>

            <Col md="8" className="p-3" />
          </Row>

          {/* Order Timeline */}
          <div
            className="d-flex justify-content-between text-center py-4 px-2"
            style={{ minWidth: "550px" }}
          >
            {timeline.map((item, index) => (
              <div
                key={index}
                className="d-flex flex-column align-items-center"
                style={{ flex: 1 }}
              >
                <div className="bg-white border shadow-sm px-2 py-1 mb-2">
                  {item.label}
                </div>

                <div
                  className="rounded-circle mb-2"
                  style={{
                    width: "12px",
                    height: "12px",
                    backgroundColor: item.completed
                      ? "#48bd91"
                      : "#1681e8",
                    border: item.completed
                      ? "none"
                      : "2px solid white",
                    outline: item.completed
                      ? "none"
                      : "1px solid #1681e8",
                  }}
                />

                <small
                  className="text-secondary text-nowrap"
                >
                  {item.date}
                </small>
              </div>
            ))}
          </div>
        </PerfectScrollbar>
      </ModalBody>

      {/* Footer */}
      <div className="border-top p-2 d-flex justify-content-end">
        <Button
          color="primary"
          outline
          size="sm"
          onClick={() => console.log("Raise SS Ticket")}
        >
          Raise SS Ticket
        </Button>
      </div>
    </Modal>
  );
};

export default CancelViewOrderModel;
