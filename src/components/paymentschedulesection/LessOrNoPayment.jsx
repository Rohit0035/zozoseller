
import React from "react";

const LessOrNoPayment = () => {
    return (
        <div>
            <h6 className="fw-semibold mb-3">
                I have received less or no payment for an order
            </h6>
            <p className="text-muted small">
                Check your order settlement details, deductions, applicable
                marketplace fees and payment status to understand the amount
                credited for an order.
            </p>
        </div>
    );
};

export default LessOrNoPayment;
