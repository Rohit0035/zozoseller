
import React, { useState } from "react";

import {
    Popover,
    PopoverHeader,
    PopoverBody,
    UncontrolledTooltip,
    Input,
    Button,
} from "reactstrap";

import {
    FiCreditCard,
    FiTruck,
    FiInfo,
    FiShoppingBag,
    FiX,
} from "react-icons/fi";

import { FaPercent } from "react-icons/fa6";
import { FaPercentage, FaPencilAlt } from "react-icons/fa";

import ServiceTaxModal from "./ServiceTaxModal";
import ConsistentPricePolicyModal from "./ConsistentPricePolicyModal";
import { Link } from "react-router-dom";


const PriceSettlementPopover = () => {
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [serviceModal, setServiceModal] = useState(false);
    const [policyModal, setPolicyModal] = useState(false);


    // Open popover
    const openPopover = () => {
        setPopoverOpen(true);
    };

    // Close ONLY using close icon
    const closePopover = () => {
        setPopoverOpen(false);
    };

    // Toggle service tax modal
    const toggleServiceModal = () => {
        setServiceModal((prev) => !prev);
    };

    // Open modal and close popover
    const openServiceModal = () => {
        setPopoverOpen(false);
        setServiceModal(true);
    };

    return (
        <>
            <span
                id="listing-price-edit"
                role="button"
                tabIndex={0}
                onClick={openPopover}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openPopover();
                    }
                }}
            >
                <FaPencilAlt style={{ fontSize: '12px' }} />
            </span>

            <Popover
                trigger="legacy"
                placement="right"
                target="listing-price-edit"
                isOpen={popoverOpen}
                className="border-0 shadow-sm"
            >
                <PopoverHeader className="d-flex justify-content-between align-items-center py-2">
                    <span className="small fw-semibold">
                        Update Listing Price
                    </span>

                    <button
                        type="button"
                        onClick={closePopover}
                        className="btn btn-link text-secondary p-0 border-0 d-flex align-items-center"
                        aria-label="Close popover"
                    >
                        <FiX size={16} />
                    </button>
                </PopoverHeader>

                <PopoverBody className="p-0">
                    <div className="px-3 pt-3 pb-2">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="d-flex align-items-center gap-2">
                                <FiCreditCard size={12} />
                                <span className="small fw-semibold">
                                    Selling Price
                                </span>
                            </div>

                            <Input
                                type="number"
                                defaultValue={390}
                                className="text-end rounded-3"
                                style={{
                                    width: "88px",
                                    height: "30px",
                                    fontSize: "14px",
                                }}
                            />
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center gap-1">
                                <FaPercent size={12} />

                                <span className="small text-secondary">
                                    GST
                                </span>

                                <span id="gst-info">
                                    <FiInfo size={12} className="text-primary" />
                                </span>

                                <UncontrolledTooltip
                                    target="gst-info"
                                    placement="top"
                                    style={{fontSize:"10px"}}
                                >
                                    GST Slab × Selling Price
                                </UncontrolledTooltip>
                            </div>

                            <span className="small text-secondary">
                                ₹2
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                            <div className="d-flex align-items-center gap-2 text-secondary">
                                <FaPercentage size={12} />

                                <span className="small">
                                    Service Charges + Other Taxes
                                </span>

                                <button
                                    type="button"
                                    onClick={openServiceModal}
                                    className="btn btn-link p-0 border-0 d-inline-flex"
                                    aria-label="View service charges"
                                >
                                    <FiInfo size={12} className="text-primary" />
                                </button>
                            </div>

                            <span className="small text-secondary">
                                +₹2
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center gap-1">
                                <FiTruck size={12} />

                                <span className="small text-secondary">
                                    Logistics Fee
                                </span>

                                <span id="logistics-info">
                                    <FiInfo size={12} className="text-primary" />
                                </span>

                                <UncontrolledTooltip
                                    target="logistics-info"
                                    placement="top"
                                    style={{fontSize:"10px"}}
                                >
                                    Shipping Charges + GST on Shipping
                                </UncontrolledTooltip>
                            </div>

                            <span className="small text-secondary">
                                +₹96
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
                            <div className="d-flex align-items-center gap-2">
                                <FiShoppingBag size={12} />

                                <span className="small fw-semibold">
                                    Bank Settlement
                                </span>
                            </div>

                            <span className="small fw-semibold">
                                ₹392
                            </span>
                        </div>
                    </div>

                    <div className="border-top p-3">
                        <div className="bg-light rounded-3 p-2 mb-3 d-flex align-items-start gap-2">
                            <span className="small text-st">
                                You can increase the settlement only 1 times a day
                            </span>
                             <Link to="javascript:void(0);">
                              <FiInfo
                                onClick={() => setPolicyModal(true)}
                                size={12}
                                className="text-secondary flex-shrink-0 mt-1"
                            />
                             </Link>
                           
                        </div>

                        <Button
                            color="primary"
                            className="w-100 fw-semibold btn-sm"
                        >
                            Apply
                        </Button>
                    </div>
                </PopoverBody>
            </Popover>

            {/* Service Tax Modal */}
            <ServiceTaxModal
                isOpen={serviceModal}
                toggle={toggleServiceModal}
            />

            {/* policy model */}
            <ConsistentPricePolicyModal
                isOpen={policyModal}
                toggle={() => setPolicyModal(false)}
            />

        </>
    );
};

export default PriceSettlementPopover;
