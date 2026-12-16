
import React, { useState } from "react";

import {
    Button,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    Popover,
    PopoverBody,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FiChevronDown,
    FiChevronRight,
    FiChevronLeft,
} from "react-icons/fi";

import "react-perfect-scrollbar/dist/css/styles.css";

const SalesPeriodFine = ({ onApply }) => {

    // --------------------------------------------------
    // INITIAL DATE
    // --------------------------------------------------

    const initialDate = new Date(2026, 10, 29);

    // --------------------------------------------------
    // DATE HELPERS
    // --------------------------------------------------

    const formatFineDate = (date) => {
        if (!date) return "";

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "2-digit",
        });
    };

    const formatFineMonth = (date) => {
        return date.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        });
    };

    const normalizeFineDate = (date) => {
        const normalized = new Date(date);
        normalized.setHours(0, 0, 0, 0);
        return normalized;
    };

    const isSameFineDate = (date1, date2) => {
        if (!date1 || !date2) return false;

        return (
            date1.getDate() === date2.getDate() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getFullYear() === date2.getFullYear()
        );
    };

    // --------------------------------------------------
    // STATES
    // --------------------------------------------------

    const [fineDateRange, setFineDateRange] = useState({
        startDate: initialDate,
        endDate: initialDate,
    });

    const [tempFineDateRange, setTempFineDateRange] = useState({
        startDate: initialDate,
        endDate: initialDate,
    });

    const [fineDatePopoverOpen, setFineDatePopoverOpen] = useState(false);
    const [fineMonthDropdownOpen, setFineMonthDropdownOpen] = useState(false);

    const [fineCalendarMonth, setFineCalendarMonth] = useState(
        new Date(2026, 10, 1)
    );

    const [fineSelectedMonth, setFineSelectedMonth] = useState(
        new Date(2026, 10, 1)
    );

    const [fineActivePeriod, setFineActivePeriod] = useState("date");

    // --------------------------------------------------
    // APPLY DATE RANGE
    // --------------------------------------------------

    const applyFineDateRange = (range, period) => {
        if (!range?.startDate || !range?.endDate) return;

        const normalizedRange = {
            startDate: normalizeFineDate(range.startDate),
            endDate: normalizeFineDate(range.endDate),
        };

        setFineDateRange(normalizedRange);
        setTempFineDateRange(normalizedRange);
        setFineActivePeriod(period);

        onApply?.({
            dateRange: normalizedRange,
            period,
        });
    };

    // --------------------------------------------------
    // CALENDAR NAVIGATION
    // --------------------------------------------------

    const changeFineCalendarMonth = (offset) => {
        setFineCalendarMonth((prev) => {
            return new Date(
                prev.getFullYear(),
                prev.getMonth() + offset,
                1
            );
        });
    };

    // --------------------------------------------------
    // GET CALENDAR DAYS
    // MONDAY FIRST
    // --------------------------------------------------

    const getFineMonthDays = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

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

    // --------------------------------------------------
    // CHECK DATE RANGE
    // --------------------------------------------------

    const isFineDateInRange = (date) => {
        const { startDate, endDate } = tempFineDateRange;

        if (!date || !startDate || !endDate) return false;

        const current = normalizeFineDate(date).getTime();
        const start = normalizeFineDate(startDate).getTime();
        const end = normalizeFineDate(endDate).getTime();

        return (
            current >= Math.min(start, end) &&
            current <= Math.max(start, end)
        );
    };

    // --------------------------------------------------
    // SELECT CALENDAR DATE
    // --------------------------------------------------

    const selectFineCalendarDate = (date) => {
        if (!tempFineDateRange.startDate || tempFineDateRange.endDate) {
            setTempFineDateRange({
                startDate: date,
                endDate: null,
            });
            return;
        }

        if (date < tempFineDateRange.startDate) {
            setTempFineDateRange({
                startDate: date,
                endDate: tempFineDateRange.startDate,
            });
        } else {
            setTempFineDateRange((prev) => ({
                ...prev,
                endDate: date,
            }));
        }
    };

    // --------------------------------------------------
    // APPLY CUSTOM DATE RANGE
    // --------------------------------------------------

    const applyCustomFineDates = () => {
        if (
            !tempFineDateRange.startDate ||
            !tempFineDateRange.endDate
        ) return;

        const startDate = tempFineDateRange.startDate;

        applyFineDateRange(tempFineDateRange, "custom");

        setFineSelectedMonth(
            new Date(
                startDate.getFullYear(),
                startDate.getMonth(),
                1
            )
        );

        setFineCalendarMonth(
            new Date(
                startDate.getFullYear(),
                startDate.getMonth(),
                1
            )
        );

        setFineDatePopoverOpen(false);
    };

    // --------------------------------------------------
    // QUICK PERIOD FILTER
    // --------------------------------------------------

    const selectFineQuickPeriod = (period) => {
        const today = normalizeFineDate(new Date());

        let startDate = new Date(today);
        let endDate = new Date(today);

        if (period === "week") {
            const day = (today.getDay() + 6) % 7;

            startDate.setDate(today.getDate() - day);
            endDate = new Date(startDate);
            endDate.setDate(startDate.getDate() + 6);
        }

        applyFineDateRange(
            {
                startDate,
                endDate,
            },
            period
        );

        setFineSelectedMonth(
            new Date(
                startDate.getFullYear(),
                startDate.getMonth(),
                1
            )
        );

        setFineCalendarMonth(
            new Date(
                startDate.getFullYear(),
                startDate.getMonth(),
                1
            )
        );

        setFineMonthDropdownOpen(false);
        setFineDatePopoverOpen(false);
    };

    // --------------------------------------------------
    // MONTH FILTER
    // --------------------------------------------------

    const selectFineMonth = (month) => {
        const selectedMonth = new Date(
            month.getFullYear(),
            month.getMonth(),
            1
        );

        const range = {
            startDate: selectedMonth,
            endDate: new Date(
                month.getFullYear(),
                month.getMonth() + 1,
                0
            ),
        };

        setFineSelectedMonth(selectedMonth);
        setFineCalendarMonth(selectedMonth);

        applyFineDateRange(range, "month");

        setFineMonthDropdownOpen(false);
        setFineDatePopoverOpen(false);
    };

    // --------------------------------------------------
    // CALENDAR RENDERER
    // --------------------------------------------------

    const renderFineCalendar = (monthDate) => {
        const days = getFineMonthDays(monthDate);

        const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

        return (
            <div className="flex-fill">

                <div className="fw-semibold text-dark mb-3 small">
                    {formatFineMonth(monthDate)}
                </div>

                <div
                    className="d-grid"
                    style={{
                        gridTemplateColumns: "repeat(7, 1fr)",
                    }}
                >
                    {weekdays.map((day, index) => (
                        <div
                            key={`${day}-${index}`}
                            className={`text-center fw-semibold small mb-2 ${
                                index >= 5
                                    ? "text-danger"
                                    : "text-secondary"
                            }`}
                        >
                            {day}
                        </div>
                    ))}

                    {days.map((date, index) => {
                        const selectedStart = isSameFineDate(
                            date,
                            tempFineDateRange.startDate
                        );

                        const selectedEnd = isSameFineDate(
                            date,
                            tempFineDateRange.endDate
                        );

                        const selected = selectedStart || selectedEnd;
                        const inRange = isFineDateInRange(date);

                        return (
                            <button
                                key={
                                    date
                                        ? date.toISOString()
                                        : `empty-${index}`
                                }
                                type="button"
                                disabled={!date}
                                onClick={() =>
                                    date && selectFineCalendarDate(date)
                                }
                                className={`btn btn-sm border-0 rounded-2 p-0 ${
                                    selected
                                        ? "bg-primary text-white fw-semibold"
                                        : inRange
                                            ? "bg-primary-subtle text-primary"
                                            : "bg-white text-dark"
                                }`}
                                style={{
                                    height: "34px",
                                    fontSize: "12px",
                                    visibility: date
                                        ? "visible"
                                        : "hidden",
                                }}
                            >
                                {date?.getDate() || ""}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    };

    // --------------------------------------------------
    // MONTH OPTIONS
    // --------------------------------------------------

    const fineMonthOptions = Array.from(
        { length: 12 },
        (_, index) =>
            new Date(
                initialDate.getFullYear(),
                initialDate.getMonth() - index,
                1
            )
    );

    // --------------------------------------------------
    // OPEN CUSTOM CALENDAR
    // --------------------------------------------------

    const openFineDateCalendar = () => {
        setTempFineDateRange(fineDateRange);

        setFineCalendarMonth(
            new Date(
                fineDateRange.startDate.getFullYear(),
                fineDateRange.startDate.getMonth(),
                1
            )
        );

        setFineDatePopoverOpen((prev) => !prev);
    };

    // --------------------------------------------------
    // JSX
    // --------------------------------------------------

    return (
        <div className="container-fluid p-0">

            {/* FINE PERIOD TOOLBAR */}

            <div className="d-flex align-items-center flex-wrap gap-0 mb-3">

                {/* TODAY */}

                <Button
                    color="white"
                    className={`border rounded-0 px-3 py-2 ${
                        fineActivePeriod === "today"
                            ? "text-primary bg-primary-subtle"
                            : "text-dark"
                    }`}
                    onClick={() => selectFineQuickPeriod("today")}
                >
                    <small className="fw-semibold">Today</small>
                </Button>

                {/* THIS WEEK */}

                <Button
                    color="white"
                    className={`border rounded-0 px-3 py-2 ${
                        fineActivePeriod === "week"
                            ? "text-primary bg-primary-subtle"
                            : "text-dark"
                    }`}
                    onClick={() => selectFineQuickPeriod("week")}
                >
                    <small className="fw-semibold">This Week</small>
                </Button>

                {/* MONTH DROPDOWN */}

                <Dropdown
                    isOpen={fineMonthDropdownOpen}
                    toggle={() =>
                        setFineMonthDropdownOpen((prev) => !prev)
                    }
                >
                    <DropdownToggle
                        color="white"
                        caret={false}
                        className={`border rounded-0 px-3 py-2 ${
                            fineActivePeriod === "month"
                                ? "text-primary bg-primary-subtle"
                                : "text-dark"
                        }`}
                    >
                        <small className="fw-semibold">
                            {formatFineMonth(fineSelectedMonth)}
                        </small>

                        <FiChevronDown className="ms-2" size={14} />
                    </DropdownToggle>

                    <DropdownMenu
                        className="shadow border p-0"
                        style={{ minWidth: "160px" }}
                    >
                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                            }}
                            style={{ maxHeight: "280px" }}
                        >
                            {fineMonthOptions.map((month, index) => (
                                <Button
                                    key={index}
                                    color="white"
                                    className="w-100 d-flex justify-content-between align-items-center text-dark border-0 rounded-0 py-2 px-3"
                                    onClick={() => selectFineMonth(month)}
                                >
                                    <small>
                                        {formatFineMonth(month)}
                                    </small>

                                    {isSameFineDate(
                                        fineSelectedMonth,
                                        month
                                    ) && (
                                        <span className="text-primary">
                                            ✓
                                        </span>
                                    )}
                                </Button>
                            ))}
                        </PerfectScrollbar>
                    </DropdownMenu>
                </Dropdown>

                {/* CUSTOM DATE POPOVER */}

                <div>
                    <Button
                        id="fineCustomDatePopover"
                        color="white"
                        className={`border rounded-0 px-3 py-2 ${
                            fineActivePeriod === "custom"
                                ? "text-primary bg-primary-subtle"
                                : "text-dark"
                        }`}
                        onClick={openFineDateCalendar}
                    >
                        <small className="fw-semibold">
                            Custom Dates
                        </small>

                        <FiChevronDown
                            className="ms-2"
                            size={14}
                        />
                    </Button>

                    <Popover
                        target="fineCustomDatePopover"
                        placement="bottom-start"
                        isOpen={fineDatePopoverOpen}
                        toggle={() =>
                            setFineDatePopoverOpen((prev) => !prev)
                        }
                        trigger="legacy"
                        className="border-0 shadow"
                        style={{
                            width: "420px",
                            maxWidth: "95vw",
                            backgroundColor: "#ffffff",
                            zIndex: 1080,
                        }}
                    >
                        <PopoverBody className="p-3">

                            {/* CALENDAR NAVIGATION */}

                            <div className="d-flex justify-content-between align-items-center mb-3">

                                <div>
                                    <div className="fw-semibold text-dark">
                                        Select Fine Date Range
                                    </div>

                                    <small className="text-muted">
                                        Choose start and end dates
                                    </small>
                                </div>

                                <div className="d-flex gap-3">

                                    <Button
                                        color="link"
                                        className="p-0 text-dark"
                                        onClick={() =>
                                            changeFineCalendarMonth(-1)
                                        }
                                    >
                                        <FiChevronLeft size={18} />
                                    </Button>

                                    <Button
                                        color="link"
                                        className="p-0 text-dark"
                                        onClick={() =>
                                            changeFineCalendarMonth(1)
                                        }
                                    >
                                        <FiChevronRight size={18} />
                                    </Button>

                                </div>
                            </div>

                            {/* TWO MONTH CALENDARS */}

                            <div className="d-flex gap-3">

                                {renderFineCalendar(fineCalendarMonth)}

                                <div className="border-start" />

                                {renderFineCalendar(
                                    new Date(
                                        fineCalendarMonth.getFullYear(),
                                        fineCalendarMonth.getMonth() + 1,
                                        1
                                    )
                                )}

                            </div>

                            {/* SELECTED RANGE */}

                            <div className="border-top mt-3 pt-3 d-flex justify-content-between align-items-center">

                                <small className="text-muted">
                                    {tempFineDateRange.startDate
                                        ? formatFineDate(
                                            tempFineDateRange.startDate
                                        )
                                        : "Start date"}

                                    {" - "}

                                    {tempFineDateRange.endDate
                                        ? formatFineDate(
                                            tempFineDateRange.endDate
                                        )
                                        : "End date"}
                                </small>

                                <Button
                                    color="link"
                                    className="text-primary text-decoration-none fw-semibold p-0"
                                    disabled={
                                        !tempFineDateRange.startDate ||
                                        !tempFineDateRange.endDate
                                    }
                                    onClick={applyCustomFineDates}
                                >
                                    Apply
                                </Button>

                            </div>

                        </PopoverBody>
                    </Popover>
                </div>

                {/* SELECTED DATE RANGE */}

                <small className="text-muted ms-2">
                    {formatFineDate(fineDateRange.startDate)}
                    {" - "}
                    {formatFineDate(fineDateRange.endDate)}
                </small>

            </div>
        </div>
    );
};

export default SalesPeriodFine;
