
import React from "react";
import { Button, Badge } from "reactstrap";
import PerfectScrollbar from "react-perfect-scrollbar";

import { serviceCategories, formatCurrency } from "../../data/settlementData";

const SettlementServiceTabs = ({
    activeServiceTab,
    onServiceChange,
    settlementData,
}) => {
    return (
        <PerfectScrollbar
            options={{
                suppressScrollY: true,
                suppressScrollX: false,
                wheelPropagation: false,
            }}
            className="w-100 mb-3"
        >
            <div className="d-flex align-items-center gap-2 flex-nowrap pb-2">
                {serviceCategories.map((item) => {
                    const amount = settlementData
                        .filter(
                            (row) =>
                                row.tab === "services" &&
                                row.serviceCategory === item.id
                        )
                        .reduce(
                            (total, row) => total + row.netAmount,
                            0
                        );

                    return (
                        <Button
                            key={item.id}
                            color="light"
                            size="sm"
                            className={`border rounded-pill text-nowrap flex-shrink-0 ${
                                activeServiceTab === item.id
                                    ? "border-primary text-primary"
                                    : "text-dark"
                            }`}
                            onClick={() => onServiceChange(item.id)}
                        >
                            {item.label}

                            <Badge
                                color="light"
                                className="ms-2 text-dark"
                            >
                                {formatCurrency(Math.abs(amount))}
                            </Badge>
                        </Button>
                    );
                })}
            </div>
        </PerfectScrollbar>
    );
};

export default SettlementServiceTabs;
