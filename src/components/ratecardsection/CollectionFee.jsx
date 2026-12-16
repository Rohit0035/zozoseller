
import React from "react";

const CollectionFee = () => {
    return (
        <div className="container-fluid p-0">

            {/* Collection Fee Section */}
            <div className="mb-4">
            
                <p className="text-muted small mb-3">
                    Payment collection charges for orders placed on
                    Flipkart's marketplace platform and the rates can
                    vary for Prepaid and COD orders.
                </p>

                <div
                    className="table-responsive"
                    style={{ maxWidth: "270px" }}
                >
                    <table className="table table-sm text-center align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="small fw-semibold py-2">
                                    Order Item Value
                                </th>
                                <th className="small fw-semibold py-2">
                                    Prepaid
                                </th>
                                <th className="small fw-semibold py-2">
                                    Postpaid
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="small py-2">&gt; ₹0</td>
                                <td className="small py-2">₹0</td>
                                <td className="small py-2">₹0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Customer Refund Section */}
            <div className="mt-4">
                <h6 className="fw-semibold mb-1">
                    Fee Applicable for Customer Refund
                </h6>

                <p className="text-muted small mb-3">
                    Marketplace Fee is not charged to the orders that
                    are returned due to unsuccessful delivery or
                    customer cancellations. These returns are termed
                    as Logistics Return. The following fee will be
                    charged for customer return shipments.
                </p>

                <div
                    className="table-responsive"
                    style={{ maxWidth: "378px" }}
                >
                    <table className="table table-sm text-center align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="small fw-semibold py-2">
                                    Fee Type
                                </th>
                                <th className="small fw-semibold py-2">
                                    Forward Shipment
                                </th>
                                <th className="small fw-semibold py-2">
                                    Reverse Shipment
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="small py-2">Commission</td>
                                <td className="small py-2">Charged</td>
                                <td className="small py-2">Reversed</td>
                            </tr>

                            <tr>
                                <td className="small py-2">Fixed Fee</td>
                                <td className="small py-2">Charged</td>
                                <td className="small py-2">-</td>
                            </tr>

                            <tr>
                                <td className="small py-2">
                                    Shipping Fee (Reverse)
                                </td>
                                <td className="small py-2">-</td>
                                <td className="small py-2">Charged</td>
                            </tr>

                            <tr>
                                <td className="small py-2">
                                    Pick and Pack Fee
                                </td>
                                <td className="small py-2">Charged</td>
                                <td className="small py-2">-</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default CollectionFee;
