
import React from "react";

const shippingRates = [
    {
        slab: "0kg - 0.5kg",
        rates: [
            { price: "₹0 - ₹500", weight: "0kg", local: 134, zonal: 157, national: 197, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: "₹501 - ₹1000", weight: "0kg", local: 162, zonal: 185, national: 225, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: ">= ₹1001", weight: "0kg", local: 174, zonal: 196, national: 236, extra: [70, 70, 70], increment: "+0.5kg" },
        ],
    },
    {
        slab: "0.5kg - 1kg",
        rates: [
            { price: "₹0 - ₹500", weight: "0.5kg", local: 174, zonal: 213, national: 259, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: "₹501 - ₹1000", weight: "0.5kg", local: 202, zonal: 241, national: 287, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: ">= ₹1001", weight: "0.5kg", local: 213, zonal: 252, national: 298, extra: [70, 70, 70], increment: "+0.5kg" },
        ],
    },
    {
        slab: "1kg - 1.5kg",
        rates: [
            { price: "₹0 - ₹500", weight: "1kg", local: 230, zonal: 269, national: 326, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: "₹501 - ₹1000", weight: "1kg", local: 258, zonal: 297, national: 354, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: ">= ₹1001", weight: "1kg", local: 269, zonal: 308, national: 365, extra: [70, 70, 70], increment: "+0.5kg" },
        ],
    },
    {
        slab: "1.5kg - 2kg",
        rates: [
            { price: "₹0 - ₹500", weight: "1.5kg", local: 275, zonal: 325, national: 383, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: "₹501 - ₹1000", weight: "1.5kg", local: 303, zonal: 353, national: 411, extra: [70, 70, 70], increment: "+0.5kg" },
            { price: ">= ₹1001", weight: "1.5kg", local: 314, zonal: 365, national: 422, extra: [70, 70, 70], increment: "+0.5kg" },
        ],
    },
    {
        slab: "2kg - 3kg",
        rates: [
            { price: "₹0 - ₹500", weight: "2kg", local: 275, zonal: 325, national: 383, extra: [43, 51, 57], increment: "+0.5kg" },
            { price: "₹501 - ₹1000", weight: "2kg", local: 303, zonal: 353, national: 411, extra: [43, 51, 57], increment: "+0.5kg" },
            { price: ">= ₹1001", weight: "2kg", local: 314, zonal: 365, national: 422, extra: [43, 51, 57], increment: "+0.5kg" },
        ],
    },
    {
        slab: "3kg - 12kg",
        rates: [
            { price: "₹0 - ₹500", weight: "3kg", local: 360, zonal: 426, national: 495, extra: [30, 34, 41], increment: "+1kg" },
            { price: "₹501 - ₹1000", weight: "3kg", local: 388, zonal: 455, national: 523, extra: [30, 34, 41], increment: "+1kg" },
            { price: ">= ₹1001", weight: "3kg", local: 399, zonal: 466, national: 534, extra: [30, 34, 41], increment: "+1kg" },
        ],
    },
    {
        slab: "> 12kg",
        rates: [
            { price: "₹0 - ₹500", weight: "12kg", local: 623, zonal: 730, national: 859, extra: [18, 20, 23], increment: "+1kg" },
            { price: "₹501 - ₹1000", weight: "12kg", local: 651, zonal: 758, national: 887, extra: [18, 20, 23], increment: "+1kg" },
            { price: ">= ₹1001", weight: "12kg", local: 662, zonal: 769, national: 898, extra: [18, 20, 23], increment: "+1kg" },
        ],
    },
];

const ReverseShippingFee = () => {
    return (
        <div className="container-fluid p-0">
        
            <p className="text-muted small mb-4">
                Charged on reverse pick-up and shipping when customers
                return a product, and varies based on the shipment weight,
                order item value and shipment zone.
            </p>

            <h6 className="fw-semibold small mb-2">
                Reverse Shipping fee data
            </h6>

            <div className="table-responsive rounded-3">
                <table className="table table-sm text-center align-middle mb-0 small">
                    <thead className="table-light">
                        <tr>
                            <th rowSpan="2">Weight slabs</th>
                            <th colSpan="5">Base Rates</th>
                        </tr>
                        <tr>
                            <th>Price</th>
                            <th>Weight</th>
                            <th>Local</th>
                            <th>Zonal</th>
                            <th>National</th>
                        </tr>
                    </thead>

                    <tbody>
                        {shippingRates.map((group, index) =>
                            group.rates.map((rate, rateIndex) => (
                                <tr key={`${index}-${rateIndex}`}>
                                    {rateIndex === 0 && (
                                        <td rowSpan={group.rates.length}>
                                            {group.slab}
                                        </td>
                                    )}

                                    <td>{rate.price}</td>

                                    <td>
                                        <div>For {rate.weight}</div>
                                        <div className="text-muted">
                                            Every {rate.increment}
                                        </div>
                                    </td>

                                    {[rate.local, rate.zonal, rate.national].map(
                                        (amount, i) => (
                                            <td key={i}>
                                                <div className="fw-semibold">
                                                    ₹{amount}
                                                </div>
                                                <div className="text-muted">
                                                    + ₹{rate.extra[i]}
                                                </div>
                                            </td>
                                        )
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="bg-light rounded-3 p-3 mt-3">
                <h6 className="fw-semibold mb-3">Example :</h6>

                <p className="small fw-semibold mb-3">
                    You want to calculate the reverse shipping fee of a
                    3kg product that costs ₹280 in the local zone.
                </p>

                <div className="table-responsive">
                    <table className="table table-sm text-center align-middle mb-2 bg-white small">
                        <thead className="table-light">
                            <tr>
                                <th rowSpan="2">Weight slabs</th>
                                <th colSpan="5">Base Rates</th>
                            </tr>
                            <tr>
                                <th>Price</th>
                                <th>Weight</th>
                                <th>Local</th>
                                <th>Zonal</th>
                                <th>National</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>2.0 kg - 3.0 kg</td>
                                <td>₹0 - ₹300</td>
                                <td>
                                    For 2.0 kg
                                    <br />
                                    <span className="text-muted">
                                        Every +0.5 kg
                                    </span>
                                </td>
                                <td>
                                    ₹0
                                    <br />
                                    <span className="text-muted">+ ₹5</span>
                                </td>
                                <td>
                                    ₹0
                                    <br />
                                    <span className="text-muted">+ ₹5</span>
                                </td>
                                <td>
                                    ₹16
                                    <br />
                                    <span className="text-muted">+ ₹5</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="small">
                    <p className="mb-2">
                        Base rate for 2.0 kg within the price range of
                        ₹0 - ₹300 in local zone is ₹0.
                    </p>

                    <p className="mb-2">
                        Additional charge / 0.5 kg = ₹5
                    </p>

                    <p className="mb-2">
                        Therefore, additional charge for 1.0 kg = ₹5 × 2
                    </p>

                    <p className="fw-semibold mb-0">
                        Total shipping fees = ₹0 + ₹10 = ₹10
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ReverseShippingFee;
