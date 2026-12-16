
import React, { useState } from "react";
import {
    Button,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    Input,
    InputGroup,
    InputGroupText,
} from "reactstrap";

import DatePicker from "react-datepicker";

import {
    FiSliders,
    FiChevronDown,
    FiSearch,
    FiCalendar,
} from "react-icons/fi";

import "react-datepicker/dist/react-datepicker.css";

const OrderListFilter = ({ onApply, totalOrders = 4 }) => {

    const [openFilter, setOpenFilter] = useState("");

    const [orderDateRange, setOrderDateRange] = useState([null, null]);
    const [dispatchDateRange, setDispatchDateRange] = useState([null, null]);

    const [orderStartDate, orderEndDate] = orderDateRange;
    const [dispatchStartDate, dispatchEndDate] = dispatchDateRange;

    const [selectedStatus, setSelectedStatus] = useState([]);
    const [statusSearch, setStatusSearch] = useState("");

    const statusOptions = [
        "Pickup Complete",
        "Dispatched",
        "Shipped",
    ];

    const toggleFilter = (name) => {
        setOpenFilter(prev => prev === name ? "" : name);
    };

    const toggleStatus = (status) => {
        setSelectedStatus(prev =>
            prev.includes(status)
                ? prev.filter(item => item !== status)
                : [...prev, status]
        );
    };

    const applyFilters = () => {
        const filters = {
            orderDateRange: {
                startDate: orderStartDate,
                endDate: orderEndDate,
            },
            readyForDispatch: {
                startDate: dispatchStartDate,
                endDate: dispatchEndDate,
            },
            status: selectedStatus,
        };

        onApply?.(filters);
        setOpenFilter("");
    };

    const formatDateRange = (start, end) => {
        if (!start) return "";

        const format = date =>
            date.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });

        return end
            ? `${format(start)} - ${format(end)}`
            : format(start);
    };

    const renderDateFilter = (name, label, dateRange, setDateRange) => {
        const [startDate, endDate] = dateRange;

        return (
            <Dropdown
                isOpen={openFilter === name}
                toggle={() => toggleFilter(name)}
            >
                <DropdownToggle
                    tag="button"
                    color="light"
                    className="btn btn-light border d-flex align-items-center rounded-0"
                >
                    <span>
                        {label}
                        {startDate && (
                            <small className="text-primary ms-1">
                                ({formatDateRange(startDate, endDate)})
                            </small>
                        )}
                    </span>
                    <FiChevronDown size={15} />
                </DropdownToggle>

                <DropdownMenu className="p-0">
                    <div className="p-3 border-bottom d-flex align-items-center gap-2 fw-semibold small">
                        <FiCalendar size={12} />
                        Select {label}
                    </div>

                    <div className="p-2">
                        <DatePicker
                            selectsRange
                            startDate={startDate}
                            endDate={endDate}
                            onChange={setDateRange}
                            monthsShown={1}
                            inline
                            showDisabledMonthNavigation
                            calendarStartDay={1}
                        />
                    </div>

                    <div className="p-2 border-top d-flex justify-content-between">
                        <Button
                            color="link"
                            size="sm"
                            onClick={() => setDateRange([null, null])}
                        >
                            Clear
                        </Button>

                        <Button
                            color="primary"
                            size="sm"
                            onClick={() => setOpenFilter("")}
                        >
                            Done
                        </Button>
                    </div>
                </DropdownMenu>
            </Dropdown>
        );
    };

    return (
        <div className="w-100">

            <div className="d-flex align-items-center flex-wrap">

                {/* FILTER ICON */}
                <Button
                    color="light"
                    className="border d-flex align-items-center justify-content-center rounded-0 py-2"
                    onClick={() => toggleFilter("all")}
                    title="Filters"
                >
                    <FiSliders size={20} />
                </Button>

                {/* ORDER DATE RANGE */}
                {renderDateFilter(
                    "orderDate",
                    "Order Date Range",
                    orderDateRange,
                    setOrderDateRange
                )}

                {/* READY FOR DISPATCH */}
                {renderDateFilter(
                    "dispatchDate",
                    "Ready for Dispatch On",
                    dispatchDateRange,
                    setDispatchDateRange
                )}

                {/* STATUS */}
                <Dropdown
                    isOpen={openFilter === "status"}
                    toggle={() => toggleFilter("status")}
                >
                    <DropdownToggle
                        tag="button"
                        className="btn btn-light border d-flex align-items-center gap-2"
                    >
                        Status

                        {selectedStatus.length > 0 && (
                            <span className="badge bg-primary rounded-pill">
                                {selectedStatus.length}
                            </span>
                        )}

                        <FiChevronDown size={15} />
                    </DropdownToggle>

                    <DropdownMenu className="p-2" style={{ minWidth: "240px" }}>

                        <InputGroup className="mb-2">
                            <Input
                                placeholder="Search Parameter"
                                value={statusSearch}
                                onChange={e => setStatusSearch(e.target.value)}
                            />
                            <InputGroupText>
                                <FiSearch />
                            </InputGroupText>
                        </InputGroup>

                        <div className="d-flex flex-column gap-2 py-2">
                            {statusOptions
                                .filter(status =>
                                    status.toLowerCase().includes(
                                        statusSearch.toLowerCase()
                                    )
                                )
                                .map(status => (
                                    <label
                                        key={status}
                                        className="d-flex justify-content-between align-items-center"
                                    >
                                        <span>{status}</span>
                                        <Input
                                            type="checkbox"
                                            className="m-0"
                                            checked={selectedStatus.includes(status)}
                                            onChange={() => toggleStatus(status)}
                                        />
                                    </label>
                                ))}
                        </div>

                        <div className="border-top pt-2 d-flex justify-content-between">
                            <Button
                                color="link"
                                size="sm"
                                onClick={() => setSelectedStatus([])}
                            >
                                Clear
                            </Button>

                            <Button
                                color="link"
                                size="sm"
                                onClick={() => setOpenFilter("")}
                            >
                                Done
                            </Button>
                        </div>

                    </DropdownMenu>
                </Dropdown>

                {/* APPLY */}
                <Button
                    color="primary"
                    onClick={applyFilters}
                >
                    Apply
                </Button>

                

            </div>
            
        </div>
    );
};

export default OrderListFilter;