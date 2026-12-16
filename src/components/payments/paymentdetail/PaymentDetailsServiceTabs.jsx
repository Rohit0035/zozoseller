
import React from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
import { Button } from "reactstrap";

const PaymentDetailsServiceTabs = ({
    tabs,
    activeServiceTab,
    setActiveServiceTab,
    data,
}) => {
    const getAmount = (category) => {
        return data
            .filter((item) => item.serviceCategory === category)
            .reduce((total, item) => total + item.netAmount, 0);
    };

    return (
        <div className="border-bottom mb-3">
            <PerfectScrollbar
                options={{
                    suppressScrollY: true,
                    suppressScrollX: false,
                    wheelPropagation: false,
                }}
                className="w-100"
            >
                <div className="d-flex align-items-center gap-2 flex-nowrap pb-2">
                    {tabs.map((tab) => (
                        <Button
                            key={tab.id}
                            size="sm"
                            color={activeServiceTab === tab.id ? "primary" : "secondary"}
                            outline={activeServiceTab !== tab.id}
                            className="text-nowrap flex-shrink-0"
                            onClick={() => setActiveServiceTab(tab.id)}
                        >
                            {tab.label}
                            <span className="ms-2">
                                ₹{Math.abs(getAmount(tab.id)).toLocaleString("en-IN")}
                            </span>
                        </Button>
                    ))}
                </div>
            </PerfectScrollbar>
        </div>
    );
};

export default PaymentDetailsServiceTabs;
