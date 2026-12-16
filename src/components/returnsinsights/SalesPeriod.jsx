
import React, { useState } from "react";
import {
    Button,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    Input,
    InputGroup,
    InputGroupText,
    Popover,
    PopoverBody,
    Label,
} from "reactstrap";

import Select from "react-select";
import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FiSliders,
    FiSearch,
    FiChevronDown,
    FiChevronRight,
    FiChevronLeft,
    FiMoreVertical,
} from "react-icons/fi";

import "react-perfect-scrollbar/dist/css/styles.css";

const SalesPeriod = ({ onApply }) => {

    const formatDate = (date) => {
        if (!date) return "";
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "2-digit",
        }).replace(/ /g, " ");
    };

    const initialDate = new Date(2026, 10, 29);

    const [dateRange, setDateRange] = useState({
        startDate: initialDate,
        endDate: initialDate,
    });

    const [tempDateRange, setTempDateRange] = useState({
        startDate: initialDate,
        endDate: initialDate,
    });

    const [datePopoverOpen, setDatePopoverOpen] = useState(false);
    const [monthDropdownOpen, setMonthDropdownOpen] = useState(false);

    const [calendarMonth, setCalendarMonth] = useState(
        new Date(2026, 10, 1)
    );

    const [selectedMonth, setSelectedMonth] = useState(
        new Date(2026, 9, 1)
    );

    const [activePeriod, setActivePeriod] = useState("date");


    const changeMonth = (offset) => {
        setCalendarMonth(prev =>
            new Date(prev.getFullYear(), prev.getMonth() + offset, 1)
        );
    };

    const getMonthDays = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // Monday-first calendar
        const startOffset = (firstDay.getDay() + 6) % 7;

        const days = [];

        for (let i = 0; i < startOffset; i++) {
            days.push(null);
        }

        for (let day = 1; day <= lastDay.getDate(); day++) {
            days.push(new Date(year, month, day));
        }

        while (days.length % 7 !== 0) {
            days.push(null);
        }

        return days;
    };

    const isSameDate = (a, b) => {
        if (!a || !b) return false;

        return (
            a.getDate() === b.getDate() &&
            a.getMonth() === b.getMonth() &&
            a.getFullYear() === b.getFullYear()
        );
    };

    const isDateInRange = (date) => {
        const { startDate, endDate } = tempDateRange;

        if (!date || !startDate || !endDate) return false;

        return date >= startDate && date <= endDate;
    };

    const handleDateClick = (date) => {
        if (!tempDateRange.startDate || tempDateRange.endDate) {
            setTempDateRange({
                startDate: date,
                endDate: null,
            });
        } else {
            if (date < tempDateRange.startDate) {
                setTempDateRange({
                    startDate: date,
                    endDate: tempDateRange.startDate,
                });
            } else {
                setTempDateRange(prev => ({
                    ...prev,
                    endDate: date,
                }));
            }
        }
    };

    const applyDateRange = () => {
        if (!tempDateRange.startDate || !tempDateRange.endDate) return;

        setDateRange(tempDateRange);
        setActivePeriod("custom");
        setDatePopoverOpen(false);

        onApply?.({
            ...selectedFilters,
            ...moreValues,
            dateRange: tempDateRange,
            bankSettlement: {
                minimum: minSettlement,
                maximum: maxSettlement,
            },
        });
    };

    const selectQuickPeriod = (period) => {
        const today = new Date();
        let start = new Date(today);
        let end = new Date(today);

        if (period === "week") {
            const day = (today.getDay() + 6) % 7;
            start.setDate(today.getDate() - day);
            end.setDate(start.getDate() + 6);
        }

        if (period === "today") {
            start = new Date(today);
            end = new Date(today);
        }

        setDateRange({
            startDate: start,
            endDate: end,
        });

        setTempDateRange({
            startDate: start,
            endDate: end,
        });

        setActivePeriod(period);
        setDatePopoverOpen(false);
    };

    const renderCalendar = (monthDate) => {
        const days = getMonthDays(monthDate);

        const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

        return (
            <div className="flex-fill">
                <div className="fw-semibold small mb-3">
                    {monthDate.toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                    })}
                </div>

                <div className="d-grid"
                    style={{ gridTemplateColumns: "repeat(7, 1fr)" }}
                >
                    {weekdays.map((day, index) => (
                        <div
                            key={index}
                            className={`text-center small fw-semibold mb-2 ${index >= 5 ? "text-danger" : "text-primary"
                                }`}
                        >
                            {day}
                        </div>
                    ))}

                    {days.map((date, index) => {
                        const selected =
                            isSameDate(date, tempDateRange.startDate) ||
                            isSameDate(date, tempDateRange.endDate);

                        const inRange = isDateInRange(date);

                        return (
                            <div
                                key={index}
                                className={`text-center small py-2 ${date ? "cursor-pointer" : ""
                                    } ${selected
                                        ? "bg-primary text-white rounded"
                                        : inRange
                                            ? "bg-primary-subtle"
                                            : "text-dark"
                                    }`}
                                onClick={() => date && handleDateClick(date)}
                                style={{
                                    cursor: date ? "pointer" : "default",
                                    opacity: date ? 1 : 0,
                                }}
                            >
                                {date?.getDate() || ""}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };



    const applyFilters = () => {
        const filters = {
            ...selectedFilters,
            bankSettlement: {
                minimum: minSettlement,
                maximum: maxSettlement,
            },
            ...moreValues,
            dateRange,
        };

        onApply?.(filters);
        setOpenFilter("");
    };

    return (
        <div className="container-fluid p-0">

            {/* FILTER TOOLBAR */}
            {/* SALES PERIOD */}
            <div className="d-flex align-items-center flex-wrap gap-0 mb-3">

                {/* SELECTED DATE */}
                <Button
                    color="white"
                    className={`border rounded-0 px-3 py-2 small ${activePeriod === "date" ? "text-primary bg-primary-subtle" : "text-dark"
                        }`}
                    onClick={() => selectQuickPeriod("today")}
                >
                    {formatDate(dateRange.startDate)}
                </Button>

                {/* THIS WEEK */}
                <Button
                    color="white"
                    className={`border rounded-0 px-3 py-2 small ${activePeriod === "week" ? "text-primary bg-primary-subtle" : "text-dark"
                        }`}
                    onClick={() => selectQuickPeriod("week")}
                >
                    This Week
                </Button>

                {/* MONTH DROPDOWN */}
                <Dropdown
                    isOpen={monthDropdownOpen}
                    toggle={() => setMonthDropdownOpen(!monthDropdownOpen)}
                >
                    <DropdownToggle
                        color="white"
                        className="border rounded-0 px-3 py-2 text-dark small"
                    >
                        {selectedMonth.toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                        })}

                        <FiChevronDown className="ms-2" size={14} />
                    </DropdownToggle>

                    <DropdownMenu
                        className="shadow border p-0"
                        style={{ minWidth: 150 }}
                    >
                        <PerfectScrollbar
                            options={{ suppressScrollX: true }}
                            style={{ maxHeight: 300 }}
                        >
                            {Array.from({ length: 8 }, (_, index) => {
                                const month = new Date(2026, 10 - index, 1);

                                return (
                                    <Button
                                        key={index}
                                        color="white"
                                        className="w-100 d-flex justify-content-between align-items-center text-dark small border-0 rounded-0 py-2 px-3"
                                        onClick={() => {
                                            setSelectedMonth(month);

                                            setDateRange({
                                                startDate: new Date(
                                                    month.getFullYear(),
                                                    month.getMonth(),
                                                    1
                                                ),
                                                endDate: new Date(
                                                    month.getFullYear(),
                                                    month.getMonth() + 1,
                                                    0
                                                ),
                                            });

                                            setActivePeriod("month");
                                            setMonthDropdownOpen(false);
                                        }}
                                    >
                                        {month.toLocaleDateString("en-US", {
                                            month: "short",
                                            year: "numeric",
                                        })}

                                        {isSameDate(
                                            new Date(
                                                selectedMonth.getFullYear(),
                                                selectedMonth.getMonth(),
                                                1
                                            ),
                                            month
                                        ) && (
                                                <span className="text-primary">✓</span>
                                            )}
                                    </Button>
                                );
                            })}
                        </PerfectScrollbar>
                    </DropdownMenu>
                </Dropdown>

                {/* CUSTOM DATE POPOVER */}
                <div>
                    <Button
                        id="customDatePopover"
                        color="white"
                        className={`border rounded-0 px-3 py-2 small ${activePeriod === "custom"
                            ? "text-primary"
                            : "text-dark"
                            }`}
                        onClick={() => {
                            setTempDateRange(dateRange);
                            setDatePopoverOpen(!datePopoverOpen);
                        }}
                    >
                        Custom Dates
                        <FiChevronDown className="ms-2" size={14} />
                    </Button>

                    <Popover
                        target="customDatePopover"
                        placement="bottom-start"
                        isOpen={datePopoverOpen}
                        toggle={() => setDatePopoverOpen(!datePopoverOpen)}
                        trigger="legacy"
                        className=" border-0"
                        style={{
                            width: '400px',
                            backgroundColor: "#f8f9fa"

                        }}
                    >
                        <PopoverBody className="p-3">

                            {/* CALENDAR NAVIGATION */}
                            <div className="d-flex justify-content-end gap-3 mb-3">
                                <Button
                                    color="link"
                                    className="p-0 text-dark"
                                    onClick={() => changeMonth(-1)}
                                >
                                    <FiChevronLeft size={18} />
                                </Button>

                                <Button
                                    color="link"
                                    className="p-0 text-dark"
                                    onClick={() => changeMonth(1)}
                                >
                                    <FiChevronRight size={18} />
                                </Button>
                            </div>

                            {/* TWO MONTH CALENDARS */}
                            <div className="d-flex gap-4">
                                {renderCalendar(calendarMonth)}

                                {renderCalendar(
                                    new Date(
                                        calendarMonth.getFullYear(),
                                        calendarMonth.getMonth() + 1,
                                        1
                                    )
                                )}
                            </div>

                            {/* DATE RANGE */}
                            <div className="border-top mt-3 pt-3 d-flex justify-content-between align-items-center">

                                <div className="small text-muted">
                                    {tempDateRange.startDate
                                        ? formatDate(tempDateRange.startDate)
                                        : "Start date"}

                                    {" - "}

                                    {tempDateRange.endDate
                                        ? formatDate(tempDateRange.endDate)
                                        : "End date"}
                                </div>

                                <Button
                                    color="link"
                                    className="text-primary text-decoration-none fw-semibold p-0"
                                    disabled={!tempDateRange.startDate || !tempDateRange.endDate}
                                    onClick={applyDateRange}
                                >
                                    Done
                                </Button>
                            </div>
                        </PopoverBody>
                    </Popover>
                </div>
            </div>
        </div>
    );
};

export default SalesPeriod;
