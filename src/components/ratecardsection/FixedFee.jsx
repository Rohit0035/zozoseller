
import React, { useState } from "react";

const FixedFee = () => {
    const [activeTab, setActiveTab] = useState("Gold");

    const sellerTabs = [
        { name: "Bronze", color: "#F5A477", letter: "B" },
        { name: "Silver", color: "#B9BAC0", letter: "S" },
        { name: "Gold", color: "#F5C431", letter: "G" },
        { name: "Diamond", color: "#5CC8ED", letter: "D" },
    ];

    const feeData = {
        Gold: [
            { value: "₹0 - ₹1500", fee: "₹0" },
            { value: "> ₹1501", fee: "₹10" },
        ],
    };

    return (
        <div className="fixed-fee-container">

            <p className="text-muted small mb-4">
                This fee is charged on every successful sale on Flipkart's
                marketplace platform that is any order which is not cancelled.
                The rate varies based on the seller tier.
            </p>

            {/* Info Banner */}
            <div className="alert alert-light border border-primary rounded-3
                d-flex align-items-center gap-3 py-2 mb-4">
                <span className="info-icon">i</span>
                <small>
                    The fixed fee will be according to your tier on that date
                </small>
            </div>

            {/* Seller Tier Tabs */}
            <div className="seller-tabs d-flex align-items-center gap-4 border-bottom">
                {sellerTabs.map((tab) => (
                    <button
                        key={tab.name}
                        type="button"
                        className={`seller-tab btn btn-light b-2 btn-sm ${activeTab === tab.name ? "active" : ""
                            }`}
                        onClick={() => setActiveTab(tab.name)}
                    >
                        <span
                            className="seller-icon"
                            style={{
                                backgroundColor: tab.color,
                            }}
                        >
                            {tab.letter}
                        </span>
                        <span>{tab.name} Seller</span>
                    </button>
                ))}
            </div>

            {/* Fee Table */}
            <div className="fee-table-wrapper mt-4">
                <table className="table fee-table mb-0">
                    <thead>
                        <tr>
                            <th>Order Item Value</th>
                            <th>Fee charged</th>
                        </tr>
                    </thead>

                    <tbody>
                        {feeData[activeTab] ? (
                            feeData[activeTab].map((item, index) => (
                                <tr key={index}>
                                    <td>{item.value}</td>
                                    <td>{item.fee}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="2" className="text-center">
                                    Fee details are not available.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FixedFee;
