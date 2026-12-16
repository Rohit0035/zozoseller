
import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const PaymentDetailsTabs = ({ tabs, activeTab, setActiveTab }) => {
    return (
        <Nav tabs className="mb-3 flex-nowrap overflow-auto">
            {tabs.map((tab) => (
                <NavItem key={tab.id} className="flex-shrink-0">
                    <NavLink
                        href="#"
                        active={activeTab === tab.id}
                        onClick={(e) => {
                            e.preventDefault();
                            setActiveTab(tab.id);
                        }}
                        className="text-nowrap"
                        style={{ cursor: "pointer" }}
                    >
                        {tab.label}
                    </NavLink>
                </NavItem>
            ))}
        </Nav>
    );
};

export default PaymentDetailsTabs;
