
import React, { useMemo, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Input,
    Badge,
    Breadcrumb,
    BreadcrumbItem,
} from "reactstrap";

import Select from "react-select";

import {
    FiChevronRight,
    FiSearch,
    FiRotateCcw,
    FiCalendar,
    FiMessageSquare,
    FiExternalLink,
    FiClock,
    FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const MyTicketsIndex = () => {
    const [activeTab, setActiveTab] = useState("General Tickets");
    const [category, setCategory] = useState(null);
    const [subIssue, setSubIssue] = useState(null);
    const [status, setStatus] = useState(null);
    const [creationDate, setCreationDate] = useState("");
    const [search, setSearch] = useState("");

    const tickets = [
        {
            id: 1,
            referenceId: "IN26120816574864905391",
            title: "Overview on rate card, marketplace fee and payment cycle",
            category: "Payments",
            subIssue: "Payment related complaints",
            status: "Closed due to no Response from Seller",
            creationDate: "2026-12-08T16:57:00",
            updatedDate: "2026-12-10T19:06:00",
            type: "General Tickets",
            feedback: true,
        },
        {
            id: 2,
            referenceId: "IN26120910461048083111",
            title: "A guide to payment reports and fee transparency",
            category: "Payments",
            subIssue: "Payment related complaints",
            status: "Resolution Shared",
            creationDate: "2026-12-09T10:46:00",
            updatedDate: "2026-12-10T13:21:00",
            type: "General Tickets",
            feedback: false,
        },
        {
            id: 3,
            referenceId: "IN2612091044320973144",
            title: "A guide to payment reports and fee transparency",
            category: "Payments",
            subIssue: "Payment related complaints",
            status: "Resolved",
            creationDate: "2026-12-09T10:44:00",
            updatedDate: "2026-12-09T10:44:00",
            type: "General Tickets",
            feedback: false,
        },
        {
            id: 4,
            referenceId: "IN26121011234567890123",
            title: "Order payment settlement not received",
            category: "Payments",
            subIssue: "Payment not received",
            status: "In Progress",
            creationDate: "2026-12-10T11:23:00",
            updatedDate: "2026-12-10T15:30:00",
            type: "General Tickets",
            feedback: false,
        },
        {
            id: 5,
            referenceId: "IN26121112456789012345",
            title: "Return pickup and refund status enquiry",
            category: "Returns",
            subIssue: "Refund related complaints",
            status: "Open",
            creationDate: "2026-12-11T12:45:00",
            updatedDate: "2026-12-11T12:45:00",
            type: "General Tickets",
            feedback: false,
        },
        {
            id: 6,
            referenceId: "IN26121113456789012345",
            title: "Product listing issue",
            category: "Orders",
            subIssue: "Listing related complaints",
            status: "Resolved",
            creationDate: "2026-12-11T13:45:00",
            updatedDate: "2026-12-11T14:15:00",
            type: "General Tickets",
            feedback: false,
        },
        {
            id: 7,
            referenceId: "SPF26121112345678901234",
            title: "Product received in damaged condition",
            category: "Returns",
            subIssue: "Product Damaged",
            status: "Under Review",
            creationDate: "2026-12-11T09:30:00",
            updatedDate: "2026-12-11T11:20:00",
            type: "SPF Claims",
            feedback: false,
        },
        {
            id: 8,
            referenceId: "SPF26121112345678901235",
            title: "Fake product received in return packet",
            category: "Returns",
            subIssue: "Fake Product",
            status: "Pending",
            creationDate: "2026-12-10T14:20:00",
            updatedDate: "2026-12-11T10:10:00",
            type: "SPF Claims",
            feedback: false,
        },
    ];

    const categoryOptions = [
        { value: "Payments", label: "Payments" },
        { value: "Orders", label: "Orders" },
        { value: "Returns", label: "Returns" },
    ];

    const subIssueOptions = [
        { value: "Payment related complaints", label: "Payment related complaints" },
        { value: "Payment not received", label: "Payment not received" },
        { value: "Refund related complaints", label: "Refund related complaints" },
        { value: "Listing related complaints", label: "Listing related complaints" },
        { value: "Product Damaged", label: "Product Damaged" },
        { value: "Fake Product", label: "Fake Product" },
    ];

    const statusOptions = [
        { value: "Open", label: "Open" },
        { value: "In Progress", label: "In Progress" },
        { value: "Pending", label: "Pending" },
        { value: "Under Review", label: "Under Review" },
        { value: "Resolution Shared", label: "Resolution Shared" },
        { value: "Resolved", label: "Resolved" },
        {
            value: "Closed due to no Response from Seller",
            label: "Closed due to no Response from Seller",
        },
    ];

    const selectStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: 36,
            height: 36,
            borderRadius: 5,
            borderColor: state.isFocused ? "#0d6efd" : "#ced4da",
            boxShadow: "none",
            fontSize: 13,
            "&:hover": {
                borderColor: "#0d6efd",
            },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: "0 10px",
        }),
        indicatorsContainer: (base) => ({
            height: 34,
        }),
        indicatorSeparator: () => ({
            display: "none",
        }),
        option: (base) => ({
            ...base,
            fontSize: 13,
            padding: "9px 12px",
        }),
        menu: (base) => ({
            ...base,
            zIndex: 100,
        }),
        placeholder: (base) => ({
            ...base,
            color: "#89919b",
        }),
    };

    const filteredTickets = useMemo(() => {
        return tickets.filter((ticket) => {
            const matchesTab = ticket.type === activeTab;

            const matchesCategory =
                !category || ticket.category === category.value;

            const matchesSubIssue =
                !subIssue || ticket.subIssue === subIssue.value;

            const matchesStatus =
                !status || ticket.status === status.value;

            const matchesDate =
                !creationDate ||
                ticket.creationDate.substring(0, 10) === creationDate;

            const matchesSearch =
                !search.trim() ||
                ticket.referenceId.toLowerCase().includes(search.trim().toLowerCase());

            return (
                matchesTab &&
                matchesCategory &&
                matchesSubIssue &&
                matchesStatus &&
                matchesDate &&
                matchesSearch
            );
        });
    }, [
        activeTab,
        category,
        subIssue,
        status,
        creationDate,
        search,
    ]);

    const resetFilters = () => {
        setCategory(null);
        setSubIssue(null);
        setStatus(null);
        setCreationDate("");
        setSearch("");
    };

    const formatDate = (date) => {
        const value = new Date(date);

        return value.toLocaleString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            day: "numeric",
            month: "short",
            year: "2-digit",
            hour12: true,
        });
    };

    const getStatusBadge = (value) => {
        switch (value) {
            case "Resolved":
                return "bg-info text-white";

            case "Resolution Shared":
                return "bg-success-subtle text-success";

            case "Closed due to no Response from Seller":
                return "bg-success text-white";

            case "In Progress":
                return "bg-primary text-white";

            case "Under Review":
                return "bg-primary-subtle text-st";

            case "Pending":
                return "bg-warning-subtle text-warning-emphasis";

            case "Open":
                return "bg-secondary-subtle text-secondary";

            default:
                return "bg-secondary text-white";
        }
    };

    return (
        <div className="bg-white min-vh-100">

            {/* Page Header */}

            <div className=" ">
                <Container fluid>
                    <Row className="align-items-center">
                        <Col>
                            <Breadcrumb className='my-2'>
                                <BreadcrumbItem>
                                    <h5>My Tickets / {activeTab}</h5>
                                </BreadcrumbItem>
                                <BreadcrumbItem active>
                                    Help Centre
                                </BreadcrumbItem>
                            </Breadcrumb>
                        </Col>

                        <Col xs="auto">
                            <Button
                                color="primary"
                                size="sm"
                                tag="a"
                                href="/help-center"
                                className="px-3 py-2"
                            >
                                Go to Help Center
                                <FiExternalLink className="ms-2" size={13} />
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </div>

            <Container fluid className="px-3 py-3">

                {/* Tabs */}

                <div className="d-flex align-items-center gap-3 border-bottom mb-3">
                    {["General Tickets", "SPF Claims"].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab);
                                resetFilters();
                            }}
                            className={`btn btn-sm rounded-0 border-0 px-0 pb-3 ${activeTab === tab
                                ? "border-bottom border-3 border-primary fw-semibold text-dark"
                                : "text-secondary"
                                }`}
                            style={{
                                marginBottom: -1,
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Filters */}

                <Row className="g-2 align-items-center mb-4">

                    <Col xs="12" sm="auto">
                        <small className="text-muted fw-medium">
                            Filter by
                        </small>
                    </Col>

                    <Col xs="12" sm={6} lg={2}>
                        <Select
                            options={categoryOptions}
                            value={category}
                            onChange={setCategory}
                            styles={selectStyles}
                            placeholder="Payments"
                            isClearable
                        />
                    </Col>

                    <Col xs="12" sm={6} lg={2}>
                        <Select
                            options={subIssueOptions}
                            value={subIssue}
                            onChange={setSubIssue}
                            styles={selectStyles}
                            placeholder="Sub Issue Type"
                            isClearable
                        />
                    </Col>

                    <Col xs="12" sm={6} lg={2}>
                        <Select
                            options={statusOptions}
                            value={status}
                            onChange={setStatus}
                            styles={selectStyles}
                            placeholder="Status"
                            isClearable
                        />
                    </Col>

                    <Col xs="12" sm={6} lg={2}>
                        <Input
                            type="date"
                            value={creationDate}
                            onChange={(e) => setCreationDate(e.target.value)}
                            style={{
                                height: 36,
                                fontSize: 13,
                            }}
                        />
                    </Col>

                    <Col xs="12" sm={6} lg={1}>
                        <Button
                            color="primary"
                            outline
                            block
                            size="sm"
                            style={{ height: 36 }}
                            onClick={resetFilters}
                        >
                            <FiRotateCcw size={13} className="me-1" />
                            Reset
                        </Button>
                    </Col>

                    <Col xs="12" lg>
                        <div className="input-group">
                            <span className="input-group-text bg-white">
                                <FiSearch size={14} className="text-muted" />
                            </span>

                            <Input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by reference id"
                                style={{
                                    height: 36,
                                    fontSize: 13,
                                }}
                            />

                            {search && (
                                <Button
                                    color="light"
                                    className="border"
                                    onClick={() => setSearch("")}
                                >
                                    ×
                                </Button>
                            )}
                        </div>
                    </Col>
                </Row>

                {/* Ticket Count */}

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <small className="text-muted">
                        Showing <strong>{filteredTickets.length}</strong> tickets
                    </small>
                </div>

                {/* Ticket Cards */}

                {filteredTickets.length > 0 ? (
                    <Row className="g-3">

                        {filteredTickets.map((ticket) => (
                            <Col xs="12" md="6" xl="4" key={ticket.id}>
                                <Link to="/view-tickets" className="text-decoration-none">
                                    <Card className="h-100 rounded-2 bg-light shadow-sm border">

                                        <CardBody className="p-3">

                                            {/* Reference ID and Status */}

                                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">

                                                <small className="text-st text-break">
                                                    Reference ID: &nbsp;
                                                    {ticket.referenceId}
                                                </small>

                                                <Badge
                                                    className={`${getStatusBadge(ticket.status)} rounded-0 flex-shrink-0`}
                                                    style={{
                                                        whiteSpace: "normal",
                                                        maxWidth: 145,
                                                        fontSize: 10,
                                                        fontWeight: 500,
                                                        lineHeight: 1.3,
                                                        padding: "4px 5px",
                                                    }}
                                                >
                                                    {ticket.status}
                                                </Badge>

                                            </div>

                                            {/* Ticket Title */}

                                            <h6
                                                className="fw-semibold mb-3"
                                                style={{
                                                    fontSize: 13,
                                                    lineHeight: 1.5,
                                                    minHeight: 20,
                                                }}
                                            >
                                                {ticket.title}
                                            </h6>

                                            {/* Ticket Information */}

                                            <Row className="g-0">

                                                <Col xs="6" className="pe-2 border-end">

                                                    <small className="text-muted d-block">
                                                        Issue
                                                    </small>

                                                    <div className="small mb-1">
                                                        {ticket.category}
                                                    </div>

                                                    <small className="text-muted d-block">
                                                        Sub Issue
                                                    </small>

                                                    <div
                                                        className="small text-truncate"
                                                        title={ticket.subIssue}
                                                    >
                                                        {ticket.subIssue}
                                                    </div>

                                                </Col>

                                                <Col xs="6" className="ps-3">

                                                    <small className="text-muted d-block">
                                                        Creation Date
                                                    </small>

                                                    <div className="small mb-1">
                                                        {formatDate(ticket.creationDate)}
                                                    </div>

                                                    <small className="text-muted d-block">
                                                        Last Updated Date
                                                    </small>

                                                    <div className="small">
                                                        {formatDate(ticket.updatedDate)}
                                                    </div>

                                                </Col>

                                            </Row>

                                        </CardBody>

                                        {/* Feedback Footer */}

                                        {ticket.feedback && (
                                            <div
                                                className="text-center text-white py-1"
                                                style={{
                                                    backgroundColor: "#f5a12d",
                                                    fontSize: 11,
                                                }}
                                            >
                                                We are awaiting your valuable feedback
                                            </div>
                                        )}

                                    </Card>
                                </Link>
                            </Col>
                        ))}

                    </Row>
                ) : (
                    <div className="text-center py-5 border rounded-3 bg-light">
                        <FiMessageSquare
                            size={35}
                            className="text-secondary mb-3"
                        />

                        <h6 className="fw-semibold">
                            No Tickets Found
                        </h6>

                        <p className="text-muted small mb-3">
                            No tickets match your selected filters.
                        </p>

                        <Button
                            color="primary"
                            outline
                            size="sm"
                            onClick={resetFilters}
                        >
                            Reset Filters
                        </Button>
                    </div>
                )}

            </Container>
        </div>
    );
};

export default MyTicketsIndex;
