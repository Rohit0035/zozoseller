import React from "react";

const ReplacementRequestFee = () => {
    const feeDetails = [
        {
            feeType: "Commission",
            forwardShipment: "Charged",
            reverseShipment: "Reversed",
            replacementShipment: "Charged",
        },
        {
            feeType: "Fixed Fee",
            forwardShipment: "Charged",
            reverseShipment: "-",
            replacementShipment: "-",
        },
        {
            feeType: "Shipping Fee (Reverse)",
            forwardShipment: "-",
            reverseShipment: "Charged",
            replacementShipment: "-",
        },
        {
            feeType: "Pick and Pack Fee",
            forwardShipment: "Charged",
            reverseShipment: "-",
            replacementShipment: "Charged",
        },
    ];

    return (
        <div>
            
            <p className="text-muted small mb-3">
                A replacement order refers to a new shipment dispatched to the
                customer to replace an item from their original purchase. The
                following fee will apply to Customer Returns: Replacement
                Shipments.
            </p>

            <div
                className="table-responsive rounded-3"
                style={{ backgroundColor: "#f8f9fa", maxWidth: "516px" }}
            >
                <table className="table table-borderless small text-center align-middle mb-0">
                    <thead>
                        <tr>
                            <th className="fw-semibold">Fee Type</th>
                            <th className="fw-semibold">Forward Shipment</th>
                            <th className="fw-semibold">Reverse Shipment</th>
                            <th className="fw-semibold">Replacement Shipment</th>
                        </tr>
                    </thead>

                    <tbody>
                        {feeDetails.map((fee, index) => (
                            <tr key={index}>
                                <td>{fee.feeType}</td>
                                <td>{fee.forwardShipment}</td>
                                <td>{fee.reverseShipment}</td>
                                <td>{fee.replacementShipment}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReplacementRequestFee;