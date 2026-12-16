import React from "react";

const CustomerRefundFee = () => {
    const fees = [
        {
            feeType: "Commission",
            forwardShipment: "Charged",
            reverseShipment: "Reversed",
        },
        {
            feeType: "Fixed Fee",
            forwardShipment: "Charged",
            reverseShipment: "-",
        },
        {
            feeType: "Shipping Fee (Reverse)",
            forwardShipment: "-",
            reverseShipment: "Charged",
        },
        {
            feeType: "Pick and Pack Fee",
            forwardShipment: "Charged",
            reverseShipment: "-",
        },
    ];

    return (
        <div>
            
            <p className="text-muted small mb-3">
                Marketplace Fee is not charged to the orders that are returned
                due to unsuccessful delivery or customer cancellations. These
                returns are termed as Logistics Return. The following fee will
                be charged for customer return shipments.
            </p>

            <div
                className="table-responsive"
                style={{ maxWidth: "380px" }}
            >
                <table className="table small text-center align-middle mb-0">
                    <thead className="table-light">
                        <tr>
                            <th>Fee Type</th>
                            <th>Forward Shipment</th>
                            <th>Reverse Shipment</th>
                        </tr>
                    </thead>

                    <tbody>
                        {fees.map((fee, index) => (
                            <tr key={index}>
                                <td>{fee.feeType}</td>
                                <td>{fee.forwardShipment}</td>
                                <td>{fee.reverseShipment}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CustomerRefundFee;