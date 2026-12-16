
import React from "react";
import {
    Nav,
    NavItem,
    NavLink,
} from "reactstrap";

const ReturnsTabs = ({ activeTab, setActiveTab }) => {
    return (
        <Nav pills className="mb-3 small">
            <NavItem>
                <NavLink
                    href="#"
                    active={activeTab === "summary"}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab("summary");
                    }}
                    className="small"
                >
                    Summary
                </NavLink>
            </NavItem>

            <NavItem>
                <NavLink
                    href="#"
                    active={activeTab === "trend"}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab("trend");
                    }}
                    className="small"
                >
                    Trend
                </NavLink>
            </NavItem>
        </Nav>
    );
};

export default ReturnsTabs;
