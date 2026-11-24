
import React, { useState } from "react";

import {
    Modal,
    ModalBody,
    Button,
    Collapse,
} from "reactstrap";

import {
    FiTruck,
    FiShoppingBag,
    FiChevronDown,
    FiInfo,
    FiPackage,
} from "react-icons/fi";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import proimg from "../../assets/images/seller/pro-1.jpg"

const ServiceTaxModal = ({ isOpen, toggle }) => {

    const [feesOpen, setFeesOpen] = useState(true);

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="md"
            zIndex={2000}
            backdrop="static"
            fade={false}
            scrollable={false}
        >

            <ModalBody className="p-2">

                <PerfectScrollbar
                    options={{
                        suppressScrollX: true,
                        wheelPropagation: false,
                    }}
                    style={{ maxHeight: "420px" }}
                >

                    <div className="d-flex align-items-center gap-2 p-2 bg-light rounded mb-2">

                        <div
                            className="d-flex align-items-center justify-content-center bg-white rounded"
                            style={{
                                width: "42px",
                                height: "42px",
                                minWidth: "42px",
                                overflow: "hidden"
                            }}
                        >
                            <img
                                src={proimg}
                                alt="Product"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    borderRadius: "4px"
                                }}
                            />
                        </div>

                        <div className="overflow-hidden">
                            <div
                                className="small fw-semibold text-dark"
                                style={{ fontSize: "14px" }}
                            >
                                ZIPRAVEL Teal & Black Graphic Gym and
                                Travel Duffel Bag Gym Duffel Bag
                            </div>

                            <div
                                className="text-secondary"
                                style={{ fontSize: "9px" }}
                            >
                                SKU: ZRGBS326002D
                            </div>
                        </div>

                    </div>


                    <div className="d-flex justify-content-between align-items-center px-2 py-2">

                        <div className="d-flex align-items-center gap-2">

                            <FiShoppingBag size={14} />

                            <span style={{ fontSize: "14px" }}>
                                Bank Settlement
                            </span>

                            <span
                                className="text-secondary bg-light px-1 rounded"
                                style={{ fontSize: "9px" }}
                            >
                                Chosen by You
                            </span>

                        </div>

                        <span
                            className="fw-semibold bg-light px-2 rounded"
                            style={{ fontSize: "14px" }}
                        >
                            ₹390
                        </span>

                    </div>


                    <div className="rounded p-2 mb-2"
                        style={{ background: "#edf3ff" }}
                    >

                        <div className="d-flex justify-content-between align-items-center">

                            <div
                                className="d-flex align-items-center gap-2"
                                role="button"
                                onClick={() => setFeesOpen(prev => !prev)}
                            >

                                <FiTruck size={14} />

                                <span
                                    className="fw-semibold"
                                    style={{ fontSize: "14px" }}
                                >
                                    Average Fees and Taxes
                                </span>

                                <FiChevronDown
                                    size={14}
                                    style={{
                                        transform: feesOpen
                                            ? "rotate(180deg)"
                                            : "rotate(0deg)",
                                        transition: "0.2s"
                                    }}
                                />

                            </div>

                            <span style={{ fontSize: "14px" }}>
                                +₹2
                            </span>

                        </div>


                        <Collapse isOpen={feesOpen}>

                            <div className="pt-2">

                                <p
                                    className="text-secondary mb-2"
                                    style={{
                                        fontSize: "12px",
                                    }}
                                >
                                    Estimated fees at a price of ₹392,
                                    based on the current rate card and
                                    order fulfilment data from 20 Sep to
                                    19 Oct for your listings in this vertical.
                                </p>


                                <div className="bg-white rounded p-2">

                                    <div className="d-flex align-items-center">

                                        <div
                                            className="text-secondary"
                                            style={{
                                                fontSize: "9px",
                                                width: "25%",
                                                lineHeight: "13px"
                                            }}
                                        >
                                            Fulfilled by You
                                        </div>


                                        <div className="flex-grow-1 text-center border-end">

                                            <div style={{ fontSize: "9px" }}>
                                                Local (0%)
                                            </div>

                                            <div
                                                className="fw-semibold"
                                                style={{ fontSize: "10px" }}
                                            >
                                                ₹2
                                            </div>

                                        </div>


                                        <div className="flex-grow-1 text-center border-end">

                                            <div style={{ fontSize: "9px" }}>
                                                Zonal (64%)
                                            </div>

                                            <div
                                                className="fw-semibold"
                                                style={{ fontSize: "10px" }}
                                            >
                                                ₹2
                                            </div>

                                        </div>


                                        <div className="flex-grow-1 text-center">

                                            <div style={{ fontSize: "9px" }}>
                                                National (36%)
                                            </div>

                                            <div
                                                className="fw-semibold"
                                                style={{ fontSize: "10px" }}
                                            >
                                                ₹2
                                            </div>

                                        </div>

                                        <div
                                            className="text-center rounded ms-1 p-1"
                                            style={{
                                                background: "#dce8ff",
                                                minWidth: "68px"
                                            }}
                                        >

                                            <div style={{ fontSize: "8px" }}>
                                                Fees and Taxes
                                            </div>

                                            <div style={{ fontSize: "8px" }}>
                                                Expected Avg
                                            </div>

                                            <div
                                                className="fw-bold"
                                                style={{ fontSize: "14px" }}
                                            >
                                                ₹2
                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </Collapse>

                    </div>


                    <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">

                        <span
                            className="text-secondary"
                            style={{ fontSize: "14px" }}
                        >
                            Seller Price <FiInfo size={11} color="#0d6efd" />
                        </span>

                        <span style={{ fontSize: "14px" }}>
                            ₹392
                        </span>

                    </div>


                    <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">

                        <span
                            className="text-secondary"
                            style={{ fontSize: "14px" }}
                        >
                            Customer Logistics Fees{" "}
                            <FiInfo size={11} color="#0d6efd" />
                        </span>

                        <span style={{ fontSize: "14px" }}>
                            +₹96
                        </span>

                    </div>


                    <div className="d-flex justify-content-between align-items-center px-3 py-2">

                        <span
                            className="fw-semibold"
                            style={{ fontSize: "14px" }}
                        >
                            <FiShoppingBag size={13} className="me-2" />
                            Listing Price
                        </span>

                        <span
                            className="fw-bold"
                            style={{ fontSize: "12px" }}
                        >
                            ₹488
                        </span>

                    </div>

                </PerfectScrollbar>


                <div className="d-flex justify-content-end pt-2 border-top">

                    <Button
                        className="btn btn-primary btn-sm text-white px-4"
                        outline
                        size="sm"
                        onClick={toggle}
                       
                    >
                        Close
                    </Button>

                </div>

            </ModalBody>

        </Modal>
    );
};

export default ServiceTaxModal;
