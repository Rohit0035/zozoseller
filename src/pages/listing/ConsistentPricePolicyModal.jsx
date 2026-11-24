
import React from "react";

import {
    Modal,
    ModalBody,
    Button,
} from "reactstrap";

import {
    FiX,
    FiTag,
    FiShield,
} from "react-icons/fi";

const ConsistentPricePolicyModal = ({ isOpen, toggle }) => {

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="lg"
            backdrop="static"
            keyboard={false}
            fade={false}
            zIndex={2000}
            contentClassName="border-0 rounded-4 shadow"
        >

            <ModalBody className="p-3 p-md-4">

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <h6 className="mb-0 fw-semibold">
                        Consistent Price Policy
                    </h6>

                    <button
                        type="button"
                        className="btn p-0 border-0 bg-transparent text-secondary"
                        onClick={toggle}
                        aria-label="Close"
                    >
                        <FiX size={19} />
                    </button>

                </div>

                <p className="mb-4">
                    Price increases are allowed only 1 times a day to
                    ensure a stable buying experience for customers.
                </p>

                <div className="d-flex align-items-start gap-3 mb-4">

                    <div className="text-success pt-1">
                        <FiTag size={16} />
                    </div>

                    <div>
                        <h6 className="fw-semibold mb-1">
                            Maintains Customer Trust & Confidence
                        </h6>

                        <p className="mb-0 text-secondary">
                            Frequent price changes can make customers
                            hesitant, reducing trust in your product.
                        </p>
                    </div>

                </div>

                <div className="d-flex align-items-start gap-3 mb-4">

                    <div className="text-success pt-1">
                        <FiShield size={16} />
                    </div>

                    <div>
                        <h6 className="fw-semibold mb-1">
                            Strengthens Buyer Loyalty
                        </h6>

                        <p className="mb-0 text-secondary">
                            Consistent pricing creates a reliable
                            shopping experience, encouraging repeat purchases.
                        </p>
                    </div>

                </div>

                <div className="d-flex justify-content-center pt-2">

                    <Button
                        color="primary"
                        size="sm"
                        onClick={toggle}
                        className="fw-semibold"
                    >
                        Got it
                    </Button>

                </div>

            </ModalBody>

        </Modal>
    );
};

export default ConsistentPricePolicyModal;
