
import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const ClaimsTabs = ({
    activeTab,
    setActiveTab,
    nfebCount,
    fbfCount,
}) => {
    return (
        <Nav tabs className="small gap-2">
            <NavItem>
                <NavLink
                    href="#nfeb"
                    active={activeTab === "nfeb"}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab("nfeb");
                    }}
                    className={`r px-4 py-2 ${
                        activeTab === "nfeb"
                            ? " text-primary"
                            : " text-dark"
                    }`}
                >
                    NFEB — Raised by you ({nfebCount})
                </NavLink>
            </NavItem>

            <NavItem>
                <NavLink
                    href="#fbf"
                    active={activeTab === "fbf"}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab("fbf");
                    }}
                    className={` px-4 py-2 ${
                        activeTab === "fbf"
                            ? " text-primary"
                            : " text-dark"
                    }`}
                >
                    FBF — Auto approved ({fbfCount})
                </NavLink>
            </NavItem>
        </Nav>
    );
};

export default ClaimsTabs;
