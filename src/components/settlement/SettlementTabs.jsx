
import React from "react";
import {
    Nav,
    NavItem,
    NavLink,
    Badge,
} from "reactstrap";

import { mainTabs, formatCurrency } from "../../data/settlementData";

const SettlementTabs = ({
    activeTab,
    onTabChange,
    tabTotals,
}) => {
    return (
        <Nav tabs className="mb-3 flex-nowrap overflow-auto">
            {mainTabs.map((tab) => (
                <NavItem key={tab.id}>
                    <NavLink
                        href="#"
                        active={activeTab === tab.id}
                        onClick={(e) => {
                            e.preventDefault();
                            onTabChange(tab.id);
                        }}
                        className="text-nowrap"
                    >
                        {tab.label}

                        <Badge
                            pill
                            color={activeTab === tab.id ? "primary" : "light"}
                            className={`ms-2 ${
                                activeTab === tab.id ? "" : "text-dark"
                            }`}
                        >
                            {formatCurrency(tabTotals[tab.id])}
                        </Badge>
                    </NavLink>
                </NavItem>
            ))}
        </Nav>
    );
};

export default SettlementTabs;
