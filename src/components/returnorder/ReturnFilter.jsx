
import React, { useState } from "react";
import {
    Button,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    Input,
} from "reactstrap";

import {
    FiSliders,
    FiChevronDown,
} from "react-icons/fi";

const ReturnFilter = ({ onApply }) => {
    const [openFilter, setOpenFilter] = useState("");
    const [dateOfClosure, setDateOfClosure] = useState("");
    const [returnType, setReturnType] = useState("");
    const [returnState, setReturnState] = useState("");

    const returnTypeOptions = [
        { label: "Logistics Return", value: "logistics-return" },
        { label: "Customer Return", value: "customer-return" },
    ];

    const returnStateOptions = [
        { label: "Yet to pickup", value: "yet-to-pickup" },
        { label: "In Transit", value: "in-transit" },
        { label: "Reaching you today", value: "reaching-today" },
        { label: "Return Delivered", value: "return-delivered" },
    ];

    const toggleFilter = (name) => {
        setOpenFilter(prev => prev === name ? "" : name);
    };

    const resetFilters = () => {
        setDateOfClosure("");
        setReturnType("");
        setReturnState("");
        setOpenFilter("");

        onApply?.({});
    };

    const applyFilters = () => {
        onApply?.({
            dateOfClosure,
            returnType,
            returnState,
        });

        setOpenFilter("");
    };

    const renderDropdown = (name, value, options, onChange) => (
        <Dropdown
            isOpen={openFilter === name}
            toggle={() => toggleFilter(name)}
            className="position-relative"
        >
            <DropdownToggle
                color="light"
                className="border bg-light text-dark rounded px-3 d-flex align-items-center justify-content-between"
                style={{ height: 40, minWidth: 150 }}
            >
                <span className="small">
                    {value
                        ? options.find(item => item.value === value)?.label
                        : name}
                </span>

                <FiChevronDown size={13} />
            </DropdownToggle>

            <DropdownMenu
                className="shadow border p-0"
                style={{
                    minWidth: 190,
                    maxHeight: 250,
                    overflowY: "auto",
                }}
            >
                {options.map(item => (
                    <div
                        key={item.value}
                        onClick={() => {
                            onChange(item.value);
                            setOpenFilter("");
                        }}
                        className="px-3 py-2 small"
                        style={{
                            cursor: "pointer",
                            background: value === item.value ? "#eef5ff" : "#fff",
                            color: "#495057",
                        }}
                    >
                        {item.label}
                    </div>
                ))}

                {value && (
                    <div className="border-top px-3 py-2 text-end">
                        <Button
                            color="link"
                            size="sm"
                            className="p-0 text-danger text-decoration-none"
                            onClick={() => onChange("")}
                        >
                            Clear
                        </Button>
                    </div>
                )}
            </DropdownMenu>
        </Dropdown>
    );

    return (
        <div className="d-flex align-items-center flex-wrap gap-2">

            {/* Filter Icon */}
            <Button
                color="light"
                className="border bg-light text-dark rounded px-3 d-flex align-items-center justify-content-center"
                style={{ height: 40, width: 42 }}
            >
                <FiSliders size={18} />
            </Button>

            {/* Date of Closure */}
            <Dropdown
                isOpen={openFilter === "dateClosure"}
                toggle={() => toggleFilter("dateClosure")}
                className="position-relative"
            >
                <DropdownToggle
                    color="light"
                    className="border bg-light text-dark rounded px-3 d-flex align-items-center justify-content-between"
                    style={{ height: 40, minWidth: 160 }}
                >
                    <span className="small">
                        {dateOfClosure || "Date of Closure"}
                    </span>
                    <FiChevronDown size={13} />
                </DropdownToggle>

                <DropdownMenu
                    className="p-3 shadow border"
                    style={{ width: 300 }}
                >
                    <div className="small fw-semibold mb-2">
                        Select Date of Closure
                    </div>

                    <Input
                        type="date"
                        value={dateOfClosure}
                        onChange={e => setDateOfClosure(e.target.value)}
                        bsSize="sm"
                    />

                    <div className="d-flex justify-content-end mt-2">
                        <Button
                            color="link"
                            size="sm"
                            className="p-0 text-danger text-decoration-none"
                            onClick={() => setDateOfClosure("")}
                        >
                            Clear
                        </Button>
                    </div>
                </DropdownMenu>
            </Dropdown>

            {/* Return Type */}
            {renderDropdown(
                "Return Type",
                returnType,
                returnTypeOptions,
                setReturnType
            )}

            {/* Return State */}
            {renderDropdown(
                "Return State",
                returnState,
                returnStateOptions,
                setReturnState
            )}

            {/* Apply */}
            <Button
                color="light"
                className="border bg-light text-st rounded px-3 d-flex align-items-center justify-content-center"
                style={{ height: 40 }}
                onClick={applyFilters}
            >
                Apply
            </Button>

            {/* Reset */}
            <Button
                color="light"
                className="border bg-light text-st rounded px-3 d-flex align-items-center justify-content-center"
                style={{ height: 40 }}
                onClick={resetFilters}
            >
                Reset
            </Button>

        </div>
    );
};

export default ReturnFilter;
