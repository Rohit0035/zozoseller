
import React from "react";

const Commission = () => {
    return (
        <div>
            <p className="text-muted small mb-4">
                This fee is charged for using the ZOZOKART marketplace
                platform. The applicable commission slabs are selected
                based on Order Item Value, and the fee is calculated as
                a percentage of the Seller Price. It excludes discounts
                offered by the seller and any Customer Add-ons amount
                recovery. Commission rates may vary by product category
                and applicable seller terms.
                <br />
                Commission is not charged in case of customer or
                logistic returns.
            </p>

            <div
                className="bg-light rounded-3 overflow-hidden"
                style={{ maxWidth: "320px" }}
            >
                <table className="table table-sm mb-0 text-center">
                    <thead>
                        <tr>
                            <th className="small py-2">
                                Order Item Value
                            </th>
                            <th className="small py-2">
                                Fee charged
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="small py-3">&gt;= ₹0</td>
                            <td className="small py-3">0%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Commission;
