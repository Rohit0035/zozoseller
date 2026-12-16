
import React from "react";

const OutOfStockOrder = () => {
    return (
        <div>
            <h6 className="fw-semibold mb-3">
                I have received an order when my listing is out of stock
            </h6>
            <p className="text-muted small">
                Review your inventory updates, listing stock quantity and
                order information to understand why an order was received.
            </p>
        </div>
    );
};

export default OutOfStockOrder;
