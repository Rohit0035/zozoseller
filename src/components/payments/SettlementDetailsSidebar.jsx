
"use client";

import React, { useState } from "react";
import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
  Collapse,
  Button,
} from "reactstrap";

import {
  FiChevronDown,
  FiChevronUp,
  FiInfo,
  FiArrowLeft,
} from "react-icons/fi";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import proimg from "../../assets/images/seller/pro-1.jpg"

const SettlementDetailsSidebar = ({
  isOpen,
  toggle,
  data = {},
}) => {
  const [sellerPriceOpen, setSellerPriceOpen] = useState(false);
  const [taxesOpen, setTaxesOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const orderDetails = [
    ["SKU ID", data.skuId || data.sku || "-"],
    ["Order Item ID", data.orderItemId || "-"],
    ["Order ID", data.orderId || "-"],
    ["Transaction Type", data.transactionType || "-"],
    ["Fulfilment Type", data.fulfillmentType || "Seller - Easy Ship"],
    ["Account", data.paymentType || "-"],
    ["Quantity", data.quantity || "1"],
    ["HSN Code", data.hsnCode || "42020200"],
    ["Shipment From", data.shipmentFrom || "IN-KA"],
    ["Shipment To", data.shipmentTo || "IN-TS"],
    ["Channel", data.channel || "FLIPKART"],
  ];

  const transactions = [
    ["Order Item Value", data.grossAmount, "text-success"],
    ["Customer Logistics Fee", data.logisticsFee ?? -96, "text-danger"],
    [
      "Seller Price",
      data.sellerPrice ?? data.grossAmount,
      "text-success",
    ],
    [
      "Marketplace Fees",
      data.marketplaceFees ?? data.deductions ?? 0,
      "text-success",
    ],
    ["Taxes", data.taxes ?? data.tax ?? 0, "text-danger"],
    [
      "Bank Settlement",
      data.settlementAmount ?? data.netAmount ?? 0,
      (data.settlementAmount ?? data.netAmount ?? 0) < 0
        ? "text-danger"
        : "text-success",
    ],
    ["Input GST Credits (GST + TCS)", data.gstCredits ?? 0.96, "text-success"],
    ["Income Tax Credits (TDS)", data.tdsCredits ?? 0.19, "text-success"],
  ];

  const shipment = [
    ["Order Date", data.orderDate || data.paymentDate || "-"],
    ["Dispatched Date", data.dispatchDate || "-"],
    ["Delivered Date", data.deliveredDate || "-"],
    ["Order settlement due date", data.expectedDate || "-"],
  ];

  const formatAmount = (value) => {
    if (value === undefined || value === null) return "-";

    const amount = Number(value);

    if (Number.isNaN(amount)) return value;

    return `${amount < 0 ? "-₹" : "₹"}${Math.abs(amount).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;
  };

  const formatSignedAmount = (value) => {
    const amount = Number(value || 0);

    return `${amount < 0 ? "- " : "+ "}₹${Math.abs(amount).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;
  };

  const gst = Number(data.gst ?? 0);
  const tcs = Number(data.tcs ?? data.tcsAmount ?? -0.96);
  const tds = Number(data.tds ?? data.tdsAmount ?? -0.19);

  const sellerPrice = Number(
    data.sellerPrice ?? data.grossAmount ?? 227
  );

  const saleAmount = Number(
    data.saleAmount ?? data.sellerPrice ?? data.grossAmount ?? 227
  );

  const totalTaxes = Number(data.taxes ?? data.tax ?? gst + tcs + tds);

  const bankSettlement = Number(
    data.settlementAmount ?? data.netAmount ?? 225.85
  );

  const historyRows = [
    {
      title: "Seller Price",
      value: sellerPrice,
      bold: true,
      expandable: true,
      children: [
        ["Sale Amount", saleAmount],
      ],
    },
    {
      title: "Taxes",
      value: totalTaxes,
      bold: true,
      expandable: true,
      children: [
        ["GST", gst],
        ["TCS", tcs],
        ["TDS", tds],
      ],
    },
    {
      title: "Bank Settlement",
      value: bankSettlement,
      bold: true,
    },
    {
      title: "Input GST Credits (GST + TCS)",
      value: data.gstCredits ?? 0.962,
    },
    {
      title: "Input Tax Credits (TDS)",
      value: data.tdsCredits ?? 0.192,
    },
  ];

  const renderHistoryAmount = (value) => (
    <span
      className={`small ${
        Number(value) < 0 ? "text-danger" : "text-success"
      }`}
    >
      {formatSignedAmount(value)}
    </span>
  );

  const renderHistory = () => (
    <div className="p-3">
      <div className="d-flex align-items-start gap-3 mb-4">
        <img
          src={proimg}
          alt="Product"
          width="60"
          height="60"
          className="border rounded object-fit-contain p-1"
        />

        <div className="flex-grow-1">
          <div className="small text-primary fw-semibold">
            {data.productName ||
              data.product ||
              data.description ||
              "Product Details"}
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <span className="badge rounded-pill bg-light text-success border border-success px-3 py-2 fw-normal">
          {data.paymentStatus || "Forward"}
        </span>

        <div className="small fw-semibold mt-2">
          Upcoming Payments
        </div>

        <div className="text-muted small mt-1">
          {data.expectedDate || "Dec 7th, 2026"}
        </div>
      </div>

      <div className="d-flex justify-content-end border-bottom pb-2 mb-2">
        <div className="small fw-semibold text-muted text-end" style={{ width: "37%" }}>
          Till Date
        </div>
      </div>

      {historyRows.map((row, index) => {
        const isOpen =
          row.title === "Seller Price"
            ? sellerPriceOpen
            : taxesOpen;

        const toggleRow = () => {
          if (row.title === "Seller Price") {
            setSellerPriceOpen(!sellerPriceOpen);
          } else {
            setTaxesOpen(!taxesOpen);
          }
        };

        return (
          <div key={index}>
            <div className="d-flex align-items-center justify-content-between gap-2 py-3 border-bottom">
              <div className="small flex-grow-1">
                <span className={row.bold ? "fw-semibold" : "text-muted"}>
                  {row.title}
                </span>

                {row.expandable && (
                  <Button
                    color="link"
                    size="sm"
                    className="p-0 ms-1 text-primary text-decoration-none"
                    onClick={toggleRow}
                  >
                    {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                  </Button>
                )}
              </div>

              <div className="text-end" style={{ width: "37%" }}>
                {renderHistoryAmount(row.value)}
              </div>
            </div>

            {row.expandable && (
              <Collapse isOpen={isOpen}>
                {row.children.map(([label, value]) => (
                  <div
                    key={label}
                    className="d-flex align-items-center justify-content-between py-2 ps-3 border-bottom"
                  >
                    <small className="text-muted">{label}</small>
                    <div style={{ width: "37%" }} className="text-end">
                      {renderHistoryAmount(value)}
                    </div>
                  </div>
                ))}
              </Collapse>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <Offcanvas
      isOpen={isOpen}
      toggle={toggle}
      direction="end"
      backdrop
      scrollable={false}
      style={{ width: "450px", maxWidth: "100%" }}
      onClosed={() => setShowHistory(false)}
    >
      <OffcanvasHeader
        toggle={toggle}
        className="border-bottom"
      >
        <div className="d-flex align-items-center gap-2">
          {showHistory && (
            <Button
              color="link"
              className="p-0 text-dark text-decoration-none"
              onClick={() => setShowHistory(false)}
              aria-label="Back to settlement details"
            >
              <FiArrowLeft size={20} />
            </Button>
          )}

          <span className="fw-semibold">
            {showHistory
              ? "Settlement history"
              : "Settlement Details"}
          </span>
        </div>
      </OffcanvasHeader>

      <OffcanvasBody className="p-0" style={{ overflow: "hidden" }}>
        <PerfectScrollbar
          options={{
            suppressScrollX: true,
            wheelPropagation: false,
            swipeEasing: true,
          }}
          style={{ height: "100%" }}
        >
          {showHistory ? (
            renderHistory()
          ) : (
            <div className="p-3">
              <div className="d-flex align-items-start gap-3 mb-4">
                <img
                  src={proimg}
                  alt="Product"
                  width="65"
                  height="65"
                  className="border rounded object-fit-contain p-1"
                />

                <div>
                  <div className="text-primary fw-semibold">
                    {data.productName ||
                      data.product ||
                      data.description ||
                      "Product Details"}
                  </div>

                  <small className="text-muted">
                    SKU: {data.skuId || data.sku || "-"}
                  </small>

                  <div className="mt-1">
                    <small className="text-muted">
                      {data.status || "Transaction Details"}
                    </small>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-primary fw-semibold mb-3">
                  Order Details
                </div>

                {orderDetails.map(([label, value], index) => (
                  <div
                    key={index}
                    className="d-flex align-items-start justify-content-between gap-2 mb-2"
                  >
                    <small className="text-muted w-50">
                      {label}
                    </small>

                    <small className="text-dark fw-medium w-50 text-break">
                      {value}
                    </small>
                  </div>
                ))}
              </div>

              <hr />

              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-primary fw-semibold">
                    Transaction Details
                  </span>

                  <Button
                    color="link"
                    className="small p-0 text-primary text-decoration-none"
                    onClick={() => setShowHistory(true)}
                  >
                    View Settlement History
                  </Button>
                </div>

                {transactions.map(([label, value, color], index) => (
                  <React.Fragment key={index}>
                    <div className="d-flex justify-content-between align-items-center gap-2 border-bottom py-2">
                      <small className="text-muted">
                        {label}

                        {label === "Seller Price" && (
                          <>
                            <FiInfo
                              className="ms-1"
                              title="Seller price after applicable adjustments."
                            />

                            <span
                              role="button"
                              className="ms-1"
                              onClick={() =>
                                setSellerPriceOpen(!sellerPriceOpen)
                              }
                            >
                              {sellerPriceOpen ? (
                                <FiChevronUp />
                              ) : (
                                <FiChevronDown />
                              )}
                            </span>
                          </>
                        )}

                        {label === "Taxes" && (
                          <span
                            role="button"
                            className="ms-1"
                            onClick={() =>
                              setTaxesOpen(!taxesOpen)
                            }
                          >
                            {taxesOpen ? (
                              <FiChevronUp />
                            ) : (
                              <FiChevronDown />
                            )}
                          </span>
                        )}
                      </small>

                      <span className={`small fw-semibold ${color}`}>
                        {formatAmount(value)}
                      </span>
                    </div>

                    {label === "Seller Price" && (
                      <Collapse isOpen={sellerPriceOpen}>
                        <div className="d-flex justify-content-between align-items-center border-bottom py-2 ps-3">
                          <small className="text-muted">
                            Sale Amount
                          </small>

                          <span className="small fw-semibold text-success">
                            {formatAmount(saleAmount)}
                          </span>
                        </div>
                      </Collapse>
                    )}

                    {label === "Taxes" && (
                      <Collapse isOpen={taxesOpen}>
                        {[
                          ["GST", gst],
                          ["TDS", tds],
                          ["TCS", tcs],
                        ].map(([taxLabel, taxValue]) => (
                          <div
                            key={taxLabel}
                            className="d-flex justify-content-between align-items-center border-bottom py-2 ps-3"
                          >
                            <small className="text-muted">
                              {taxLabel}
                            </small>

                            <span
                              className={`small fw-semibold ${
                                Number(taxValue) < 0
                                  ? "text-danger"
                                  : "text-success"
                              }`}
                            >
                              {formatAmount(taxValue)}
                            </span>
                          </div>
                        ))}
                      </Collapse>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <hr className="border-primary" />

              <div className="mt-3">
                <div className="text-primary fw-semibold mb-3">
                  Shipment Tracker
                </div>

                {shipment.map(([label, date], index) => (
                  <div
                    key={index}
                    className="d-flex align-items-center mb-3"
                  >
                    <div className="w-50 pe-2">
                      <small className="text-muted">
                        {label}
                      </small>
                    </div>

                    <div className="w-50 d-flex align-items-center">
                      <span className="text-success me-2">●</span>

                      <small className="text-dark">
                        {date}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </PerfectScrollbar>
      </OffcanvasBody>
    </Offcanvas>
  );
};

export default SettlementDetailsSidebar;