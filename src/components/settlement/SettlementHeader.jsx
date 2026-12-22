
import React, { useState } from "react";
import {
    Button,
    Row,
    Col,
    Input,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
} from "reactstrap";

import {
    FaArrowLeft,
    FaCalendarAlt,
    FaDownload,
} from "react-icons/fa";

import { DateRangePicker } from "react-date-range";
import { format } from "date-fns";
import { Link } from "react-router-dom";

const SettlementHeader = ({
    dateRange,
    setDateRange,
    searchInput,
    setSearchInput,
    onSearch,
    onDownload,
}) => {
    const [dateDropdownOpen, setDateDropdownOpen] = useState(false);

    const startDate = dateRange[0].startDate;
    const endDate = dateRange[0].endDate;

    return (
        <>
            <div className="d-flex align-items-center gap-3 mb-3">
                <Link
                    to="/payments-overview"
                    className="btn btn-light border btn-sm"
                >
                    <FaArrowLeft />
                </Link>

                <h5 className="mb-0">
                    Order-wise Settlements
                </h5>
            </div>

            <Row className="align-items-end g-3 mb-4">
                <Col xs="12" md="4" lg="3">
                    <label className="form-label small mb-1">
                        Order Created Date / Services Due Date
                    </label>

                    <Dropdown
                        isOpen={dateDropdownOpen}
                        toggle={() => setDateDropdownOpen((prev) => !prev)}
                    >
                        <DropdownToggle
                            color="light"
                            caret
                            className="w-100 border text-start d-flex justify-content-between align-items-center"
                        >
                            <span className="small text-nowrap">
                                <FaCalendarAlt className="me-2" />
                                {format(startDate, "dd MMM yyyy")} -{" "}
                                {format(endDate, "dd MMM yyyy")}
                            </span>
                        </DropdownToggle>

                        <DropdownMenu
                            className="p-2"
                            style={{
                                width: "max-content",
                                maxWidth: "95vw",
                                zIndex: 1050,
                            }}
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                        >
                            <DateRangePicker
                                ranges={dateRange}
                                onChange={(ranges) =>
                                    setDateRange([ranges.selection])
                                }
                                moveRangeOnFirstSelection={false}
                                rangeColors={["#0d6efd"]}
                                months={1}
                                direction="horizontal"
                                showDateDisplay={false}
                                showMonthAndYearPickers
                                editableDateInputs
                                maxDate={new Date()}
                            />

                            <div className="d-flex justify-content-end gap-2 border-top pt-2">
                                <Button
                                    size="sm"
                                    color="light"
                                    onClick={() => setDateDropdownOpen(false)}
                                >
                                    Close
                                </Button>

                                <Button
                                    size="sm"
                                    color="primary"
                                    onClick={() => setDateDropdownOpen(false)}
                                >
                                    Apply
                                </Button>
                            </div>
                        </DropdownMenu>
                    </Dropdown>
                </Col>

                <Col xs="auto" className="d-none d-md-block pb-2">
                    <span className="small text-muted">OR</span>
                </Col>

                <Col xs="12" md="4" lg="2">
                    <label className="form-label small mb-1">
                        Order ID / Order Item ID
                    </label>

                    <Input
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onSearch();
                        }}
                        placeholder="Search order ID"
                    />
                </Col>

                <Col xs="12" md="2" lg="1">
                    <Button
                        color="primary"
                        className="w-100"
                        onClick={onSearch}
                    >
                        Submit
                    </Button>
                </Col>

                <Col xs="12" md="auto" className="ms-md-auto">
                    <Button
                        color="warning"
                        className="w-100 text-white"
                        onClick={onDownload}
                    >
                        <FaDownload className="me-2" />
                        Download
                    </Button>
                </Col>
            </Row>
        </>
    );
};

export default SettlementHeader;
