
import React from "react";
import { Button, Input } from "reactstrap";
import { DateRangePicker } from "react-date-range";
import { format } from "date-fns";
import { FaCalendarAlt, FaDownload, FaSearch } from "react-icons/fa";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FaAngleLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";

const PaymentDetailsHeader = ({
    dateRange,
    setDateRange,
    search,
    setSearch,
    onDownload,
}) => {
    const [showCalendar, setShowCalendar] = React.useState(false);

    const rangeLabel = `${format(dateRange.startDate, "dd MMM yyyy")} - ${format(
        dateRange.endDate,
        "dd MMM yyyy"
    )}`;

    return (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">

            <div className="">
                <h5 className="mb-1 fw-semibold">
                    <span>
                        <Link to="/payments-overview" className="me-3 text-st">
                            <FaAngleLeft size={17} className="fw-bold"/>
                        </Link>
                    </span>
                    Payment Details
                </h5>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">

                <div className="position-relative">
                    <Button
                        color="light"
                        size="sm"
                        className="border"
                        onClick={() => setShowCalendar(!showCalendar)}
                    >
                        <FaCalendarAlt className="me-2" />
                        {rangeLabel}
                    </Button>

                    {showCalendar && (
                        <div
                            className="position-absolute bg-white shadow rounded mt-2"
                            style={{ right: 0, zIndex: 1050 }}
                        >
                            <DateRangePicker
                                ranges={[dateRange]}
                                onChange={(item) => setDateRange(item.selection)}
                                moveRangeOnFirstSelection={false}
                            />

                            <div className="text-end p-2 border-top">
                                <Button
                                    size="sm"
                                    color="primary"
                                    onClick={() => setShowCalendar(false)}
                                >
                                    Apply
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="position-relative">
                    <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" />

                    <Input
                        bsSize="sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search Order ID / SKU"
                        className="ps-4"
                        style={{ minWidth: "210px" }}
                    />
                </div>

                <Button
                    color="light"
                    size="sm"
                    className="border"
                    onClick={onDownload}
                >
                    <FaDownload className="me-2" />
                    Download
                </Button>

            </div>
        </div>
    );
};

export default PaymentDetailsHeader;
