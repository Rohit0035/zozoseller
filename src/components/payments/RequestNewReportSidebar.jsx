
import React, { useState } from "react";

import {
    Button,
    Nav,
    NavItem,
    NavLink,
    Form,
    FormGroup,
    Label,
    Input,
    Alert,
    Row,
    Col,
} from "reactstrap";

import Select from "react-select";
import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FaArrowLeft,
    FaCalendarAlt,
    FaInfoCircle,
} from "react-icons/fa";

// REPORT TABS
const reportTabs = [
    "Fulfilment Reports",
    "Invoices",
    "Payment Reports",
    "Tax Reports",
];

// REPORT DATA
const reportData = {
    "Fulfilment Reports": [
        {
            id: 1,
            name: "DBD Breach Shipment History",
            description:
                "Shipment-level DBD breach details for breached shipments in the selected promise DBD date range from dbd breach history fact.",
            type: "dateRange",
        },
        {
            id: 2,
            name: "DBD Breached Shipments Report",
            description:
                "Shipment-level DBD breach details for breached shipments in the selected promise DBD date range.",
            type: "dateRange",
        },
        {
            id: 3,
            name: "Orders",
            description:
                "Detailed information of all orders and evaluation of past fulfilment performance.",
            type: "dateRange",
        },
        {
            id: 4,
            name: "Pickup Report",
            description:
                "This report will provide the handover details (picked up / re-attempt) of the orders.",
            type: "dateRange",
        },
    ],

    Invoices: [],
    "Payment Reports": [],

    "Tax Reports": [
        {
            id: 5,
            name: "GSTR return report",
            description:
                "Contains summary information that can be used to file GSTR-1 and GSTR-8 returns.",
            type: "gst",
        },
    ],
};

// FREQUENCY OPTIONS
const frequencyOptions = [
    { value: "Daily", label: "Daily" },
    { value: "Weekly", label: "Weekly" },
    { value: "Monthly", label: "Monthly" },
    { value: "Quarterly", label: "Quarterly" },
];

// MONTHS
const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
];

// DATE HELPERS
const pad = (value) => String(value).padStart(2, "0");

const formatISODate = (date) => {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
    )}`;
};

const parseISODate = (value) => {
    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
};

const formatDate = (value) => {
    if (!value) return "";

    return parseISODate(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const getMonthStart = (year, month) => {
    return `${year}-${pad(month + 1)}-01`;
};

const getMonthEnd = (year, month) => {
    return formatISODate(new Date(year, month + 1, 0));
};

const getGSTMaxDate = () => {
    const date = new Date();
    date.setDate(date.getDate() - 3);
    return formatISODate(date);
};

// MAIN COMPONENT
const RequestNewReportSidebar = ({
    onSubmit,
    onClose,
    width = "100%",
    height = "100%",
}) => {
    const currentDate = new Date();

    const [activeTab, setActiveTab] = useState("Fulfilment Reports");
    const [selectedReport, setSelectedReport] = useState(null);

    const [requestType, setRequestType] = useState("oneTime");

    const [rangeType, setRangeType] = useState("monthly");

    const [selectedMonth, setSelectedMonth] = useState(
        currentDate.getMonth()
    );

    const [selectedYear, setSelectedYear] = useState(
        currentDate.getFullYear()
    );

    const [startDate, setStartDate] = useState(
        getMonthStart(currentDate.getFullYear(), currentDate.getMonth())
    );

    const [endDate, setEndDate] = useState(
        getMonthEnd(currentDate.getFullYear(), currentDate.getMonth())
    );

    const [every, setEvery] = useState(1);
    const [frequency, setFrequency] = useState(null);
    const [scheduleDate, setScheduleDate] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const isGST = selectedReport?.type === "gst";
    const gstMaxDate = getGSTMaxDate();

    const reports = reportData[activeTab] || [];

    const years = Array.from(
        { length: 6 },
        (_, index) => currentDate.getFullYear() - index
    );

    // RESET FORM
    const resetForm = () => {
        const now = new Date();

        setRequestType("oneTime");
        setRangeType("monthly");
        setSelectedMonth(now.getMonth());
        setSelectedYear(now.getFullYear());

        setStartDate(
            getMonthStart(now.getFullYear(), now.getMonth())
        );

        setEndDate(
            getMonthEnd(now.getFullYear(), now.getMonth())
        );

        setEvery(1);
        setFrequency(null);
        setScheduleDate("");
        setError("");
        setSuccess("");
    };

    // TAB CHANGE
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSelectedReport(null);
        resetForm();
    };

    // REPORT SELECTION
    const handleReportRequest = (report) => {
        setSelectedReport(report);
        resetForm();
    };

    // BACK
    const handleBack = () => {
        setSelectedReport(null);
        resetForm();
    };

    // REQUEST TYPE
    const handleRequestTypeChange = (type) => {
        setRequestType(type);
        setError("");
        setSuccess("");
    };

    // MONTH CHANGE
    const handleMonthChange = (month) => {
        const newStart = getMonthStart(selectedYear, month);
        let newEnd = getMonthEnd(selectedYear, month);

        if (isGST && newStart > gstMaxDate) return;

        if (isGST && newEnd > gstMaxDate) {
            newEnd = gstMaxDate;
        }

        setSelectedMonth(month);
        setStartDate(newStart);
        setEndDate(newEnd);
        setError("");
    };

    // YEAR CHANGE
    const handleYearChange = (year) => {
        const newStart = getMonthStart(year, selectedMonth);
        let newEnd = getMonthEnd(year, selectedMonth);

        if (isGST && newStart > gstMaxDate) return;

        if (isGST && newEnd > gstMaxDate) {
            newEnd = gstMaxDate;
        }

        setSelectedYear(year);
        setStartDate(newStart);
        setEndDate(newEnd);
        setError("");
    };

    // START DATE
    const handleStartDateChange = (value) => {
        setStartDate(value);

        if (endDate && value > endDate) {
            setEndDate(value);
        }

        setError("");
    };

    // END DATE
    const handleEndDateChange = (value) => {
        setEndDate(value);
        setError("");
    };

    // SUBMIT
    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!selectedReport) {
            setError("Please select a report.");
            return;
        }

        const payload = {
            tab: activeTab,
            reportId: selectedReport.id,
            reportName: selectedReport.name,
            requestType,
        };

        if (requestType === "oneTime") {
            if (!startDate || !endDate) {
                setError("Please select a date range.");
                return;
            }

            if (startDate > endDate) {
                setError("End date cannot be before start date.");
                return;
            }

            if (isGST && endDate > gstMaxDate) {
                setError(
                    "GST report can only be generated up to 3 days before the current date."
                );
                return;
            }

            payload.dateRange = {
                type: rangeType,
                startDate,
                endDate,
            };
        }

        if (requestType === "schedule") {
            if (!every || Number(every) < 1) {
                setError("Please enter a valid frequency interval.");
                return;
            }

            if (!frequency) {
                setError("Please select a frequency.");
                return;
            }

            if (!scheduleDate) {
                setError("Please select a start date.");
                return;
            }

            if (scheduleDate < formatISODate(new Date())) {
                setError("Schedule start date cannot be in the past.");
                return;
            }

            payload.schedule = {
                every: Number(every),
                frequency: frequency.value,
                startDate: scheduleDate,
            };
        }

        try {
            if (onSubmit) {
                onSubmit(payload);
            }

            setSuccess("Report request submitted successfully.");
        } catch (err) {
            setError("Unable to submit report request.");
        }
    };

    return (
        <div
            className="bg-white border rounded"
            style={{
                width,
                height,
                minHeight: "500px",
                overflow: "hidden",
            }}
        >
            {/* HEADER */}
            <div className="px-3 py-3 border-bottom">
                <div className="d-flex align-items-center gap-2">
                    {selectedReport && (
                        <Button
                            color="light"
                            size="sm"
                            onClick={handleBack}
                        >
                            <FaArrowLeft />
                        </Button>
                    )}

                    <div className="fw-semibold">
                        {selectedReport
                            ? selectedReport.name
                            : "Request New Report"}
                    </div>

                    <div className="ms-auto">
                        <Button
                            close
                            onClick={onClose}
                            aria-label="Close"
                        />
                    </div>
                </div>
            </div>

            {/* SCROLL AREA */}
            <PerfectScrollbar
                options={{
                    suppressScrollX: true,
                    wheelPropagation: false,
                }}
                style={{
                    height: "calc(100% - 55px)",
                    position: "relative",
                }}
            >
                <div className="p-3">

                    {/* REPORT LIST */}
                    {!selectedReport && (
                        <>
                            <Nav pills className="flex-wrap gap-2 mb-3 small">
                                {reportTabs.map((tab) => (
                                    <NavItem key={tab}>
                                        <NavLink
                                            href="#"
                                            active={activeTab === tab}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleTabChange(tab);
                                            }}
                                            className="border rounded-pill"
                                        >
                                            {tab}
                                        </NavLink>
                                    </NavItem>
                                ))}
                            </Nav>

                            {reports.length > 0 ? (
                                reports.map((report, index) => (
                                    <div
                                        key={report.id}
                                        className="d-flex align-items-start gap-3 py-3 border-bottom"
                                    >
                                        <span className="text-secondary">
                                            {index + 1}.
                                        </span>

                                        <div className="flex-grow-1">
                                            <h6 className="mb-2">
                                                {report.name}
                                            </h6>

                                            <p className="text-muted mb-2">
                                                {report.description}
                                            </p>

                                            <Button
                                                color="primary"
                                                outline
                                                size="sm"
                                                onClick={() =>
                                                    handleReportRequest(report)
                                                }
                                            >
                                                Request
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-5">
                                    <FaInfoCircle
                                        size={25}
                                        className="text-muted mb-3"
                                    />
                                    <h6>No Reports Available</h6>
                                    <p className="text-muted mb-0">
                                        No reports are available in this category.
                                    </p>
                                </div>
                            )}
                        </>
                    )}

                    {/* REPORT CONFIGURATION */}
                    {selectedReport && (
                        <Form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <Label className="fw-semibold">
                                    Selected Report
                                </Label>
                                <div className="border rounded p-3">
                                    {selectedReport.name}
                                </div>
                            </div>

                            {/* REQUEST TYPE */}
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Request Type
                                </Label>

                                <div className="d-flex flex-wrap gap-3">
                                    <Label check>
                                        <Input
                                            type="radio"
                                            name="requestType"
                                            checked={requestType === "oneTime"}
                                            onChange={() =>
                                                handleRequestTypeChange("oneTime")
                                            }
                                        />
                                        {" "}One Time
                                    </Label>

                                    <Label check>
                                        <Input
                                            type="radio"
                                            name="requestType"
                                            checked={requestType === "schedule"}
                                            onChange={() =>
                                                handleRequestTypeChange("schedule")
                                            }
                                        />
                                        {" "}Schedule
                                    </Label>
                                </div>
                            </FormGroup>

                            {/* ONE TIME DATE RANGE */}
                            {requestType === "oneTime" && (
                                <>
                                    <hr />

                                    <h6 className="mb-3">
                                        <FaCalendarAlt className="me-2" />
                                        Select Date Range
                                    </h6>

                                    {isGST ? (
                                        <Row>
                                            <Col md="6">
                                                <FormGroup>
                                                    <Label>Month</Label>
                                                    <Input
                                                        type="select"
                                                        value={selectedMonth}
                                                        onChange={(e) =>
                                                            handleMonthChange(
                                                                Number(e.target.value)
                                                            )
                                                        }
                                                    >
                                                        {months.map((month, index) => {
                                                            const monthStart =
                                                                getMonthStart(
                                                                    selectedYear,
                                                                    index
                                                                );

                                                            return (
                                                                <option
                                                                    key={month}
                                                                    value={index}
                                                                    disabled={
                                                                        monthStart > gstMaxDate
                                                                    }
                                                                >
                                                                    {month}
                                                                </option>
                                                            );
                                                        })}
                                                    </Input>
                                                </FormGroup>
                                            </Col>

                                            <Col md="6">
                                                <FormGroup>
                                                    <Label>Year</Label>
                                                    <Input
                                                        type="select"
                                                        value={selectedYear}
                                                        onChange={(e) =>
                                                            handleYearChange(
                                                                Number(e.target.value)
                                                            )
                                                        }
                                                    >
                                                        {years.map((year) => (
                                                            <option
                                                                key={year}
                                                                value={year}
                                                            >
                                                                {year}
                                                            </option>
                                                        ))}
                                                    </Input>
                                                </FormGroup>
                                            </Col>
                                        </Row>
                                    ) : (
                                        <>
                                            <FormGroup>
                                                <Label>Range Type</Label>
                                                <Input
                                                    type="select"
                                                    value={rangeType}
                                                    onChange={(e) =>
                                                        setRangeType(e.target.value)
                                                    }
                                                >
                                                    <option value="monthly">
                                                        Monthly
                                                    </option>
                                                    <option value="custom">
                                                        Custom Date Range
                                                    </option>
                                                </Input>
                                            </FormGroup>

                                            {rangeType === "monthly" && (
                                                <Row>
                                                    <Col md="6">
                                                        <FormGroup>
                                                            <Label>Month</Label>
                                                            <Input
                                                                type="select"
                                                                value={selectedMonth}
                                                                onChange={(e) =>
                                                                    handleMonthChange(
                                                                        Number(e.target.value)
                                                                    )
                                                                }
                                                            >
                                                                {months.map((month, index) => (
                                                                    <option
                                                                        key={month}
                                                                        value={index}
                                                                    >
                                                                        {month}
                                                                    </option>
                                                                ))}
                                                            </Input>
                                                        </FormGroup>
                                                    </Col>

                                                    <Col md="6">
                                                        <FormGroup>
                                                            <Label>Year</Label>
                                                            <Input
                                                                type="select"
                                                                value={selectedYear}
                                                                onChange={(e) =>
                                                                    handleYearChange(
                                                                        Number(e.target.value)
                                                                    )
                                                                }
                                                            >
                                                                {years.map((year) => (
                                                                    <option
                                                                        key={year}
                                                                        value={year}
                                                                    >
                                                                        {year}
                                                                    </option>
                                                                ))}
                                                            </Input>
                                                        </FormGroup>
                                                    </Col>
                                                </Row>
                                            )}

                                            {rangeType === "custom" && (
                                                <Row>
                                                    <Col md="6">
                                                        <FormGroup>
                                                            <Label>Start Date</Label>
                                                            <Input
                                                                type="date"
                                                                value={startDate}
                                                                max={endDate || undefined}
                                                                onChange={(e) =>
                                                                    handleStartDateChange(
                                                                        e.target.value
                                                                    )
                                                                }
                                                            />
                                                        </FormGroup>
                                                    </Col>

                                                    <Col md="6">
                                                        <FormGroup>
                                                            <Label>End Date</Label>
                                                            <Input
                                                                type="date"
                                                                value={endDate}
                                                                min={startDate || undefined}
                                                                onChange={(e) =>
                                                                    handleEndDateChange(
                                                                        e.target.value
                                                                    )
                                                                }
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                </Row>
                                            )}
                                        </>
                                    )}

                                    <Alert color="info">
                                        <FaInfoCircle className="me-2" />
                                        {formatDate(startDate)} To {formatDate(endDate)}
                                        {isGST && (
                                            <div className="mt-1">
                                                GST reports are available only up to 3 days before today.
                                            </div>
                                        )}
                                    </Alert>
                                </>
                            )}

                            {/* SCHEDULE */}
                            {requestType === "schedule" && (
                                <>
                                    <hr />

                                    <h6 className="mb-3">
                                        Schedule Report
                                    </h6>

                                    <Row>
                                        <Col md="6">
                                            <FormGroup>
                                                <Label>Repeat Every</Label>
                                                <Input
                                                    type="number"
                                                    min="1"
                                                    value={every}
                                                    onChange={(e) =>
                                                        setEvery(e.target.value)
                                                    }
                                                />
                                            </FormGroup>
                                        </Col>

                                        <Col md="6">
                                            <FormGroup>
                                                <Label>Frequency</Label>
                                                <Select
                                                    options={frequencyOptions}
                                                    value={frequency}
                                                    onChange={setFrequency}
                                                    placeholder="Select Frequency"
                                                    isClearable
                                                />
                                            </FormGroup>
                                        </Col>
                                    </Row>

                                    <FormGroup>
                                        <Label>Schedule Start Date</Label>
                                        <Input
                                            type="date"
                                            min={formatISODate(new Date())}
                                            value={scheduleDate}
                                            onChange={(e) =>
                                                setScheduleDate(e.target.value)
                                            }
                                        />
                                    </FormGroup>

                                    <Alert color="info">
                                        <FaInfoCircle className="me-2" />
                                        Your report will be generated according to the selected schedule.
                                    </Alert>
                                </>
                            )}

                            {/* VALIDATION */}
                            {error && (
                                <Alert color="danger">
                                    {error}
                                </Alert>
                            )}

                            {success && (
                                <Alert color="success">
                                    {success}
                                </Alert>
                            )}

                            {/* ACTIONS */}
                            <div className="d-flex justify-content-end gap-2 mt-4">
                                <Button
                                    color="secondary"
                                    outline
                                    type="button"
                                    onClick={handleBack}
                                >
                                    Back
                                </Button>

                                <Button
                                    color="primary"
                                    type="submit"
                                >
                                    Request Report
                                </Button>
                            </div>

                        </Form>
                    )}
                </div>
            </PerfectScrollbar>
        </div>
    );
};

export default RequestNewReportSidebar;
