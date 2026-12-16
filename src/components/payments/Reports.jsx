
import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
    Breadcrumb,
    BreadcrumbItem,
    Offcanvas
} from "reactstrap";

import DataTable from "react-data-table-component";
import Select from "react-select";

import {
    FiDownload,
    FiCheck,
    FiFilter,
    FiSliders,
} from "react-icons/fi";

import * as XLSX from "xlsx";
import RequestNewReportSidebar from "./RequestNewReportSidebar";

const reportData = [
    {
        id: 1,
        type: "Tax Reports",
        subType: "Sales Report",
        dateRange: "Nov 1 2026 To Nov 30 2026",
        requestedOn: "One Time Nov 30 2026",
        generatedOn: "02 Dec 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 2,
        type: "Tax Reports",
        subType: "TDS",
        dateRange: "Oct 1 2026 To Oct 31 2026",
        requestedOn: "One Time Nov 10 2026",
        generatedOn: "10 Nov 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 3,
        type: "Tax Reports",
        subType: "Sales Report V3",
        dateRange: "Oct 1 2026 To Oct 31 2026",
        requestedOn: "One Time Nov 10 2026",
        generatedOn: "10 Nov 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 4,
        type: "Tax Reports",
        subType: "GSTR return report",
        dateRange: "Oct 1 2026 To Oct 31 2026",
        requestedOn: "One Time Nov 10 2026",
        generatedOn: "10 Nov 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 5,
        type: "Fulfilment Reports",
        subType: "Order Report",
        dateRange: "Nov 1 2026 To Nov 30 2026",
        requestedOn: "One Time Dec 01 2026",
        generatedOn: "02 Dec 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 6,
        type: "Invoice Reports",
        subType: "Invoice Summary",
        dateRange: "Nov 1 2026 To Nov 30 2026",
        requestedOn: "One Time Dec 01 2026",
        generatedOn: "02 Dec 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 7,
        type: "Payment Reports",
        subType: "Payment Summary",
        dateRange: "Nov 1 2026 To Nov 30 2026",
        requestedOn: "One Time Dec 01 2026",
        generatedOn: "02 Dec 2026",
        status: "Generated",
        requestStatus: "Requested",
    },
    {
        id: 8,
        type: "Tax Reports",
        subType: "TDS Report",
        dateRange: "Dec 1 2026 To Dec 31 2026",
        requestedOn: "Weekly",
        generatedOn: "-",
        status: "Scheduled",
        requestStatus: "Scheduled",
    },
    {
        id: 9,
        type: "Fulfilment Reports",
        subType: "Order Report",
        dateRange: "Dec 1 2026 To Dec 31 2026",
        requestedOn: "Daily",
        generatedOn: "-",
        status: "Scheduled",
        requestStatus: "Scheduled",
    },
];

const categories = [
    "All",
    "Fulfilment",
    "Invoices",
    "Payment",
    "Tax",
];

const subtypeOptions = [
    { value: "GSTR return report", label: "GSTR return report" },
    { value: "Sales Report", label: "Sales Report" },
    { value: "Sales Report V3", label: "Sales Report V3" },
    { value: "TDS", label: "TDS" },
    { value: "Order Report", label: "Order Report" },
    { value: "Invoice Summary", label: "Invoice Summary" },
    { value: "Payment Summary", label: "Payment Summary" },
];

const Reports = () => {
    const [activeCategory, setActiveCategory] = useState("Tax");
    const [selectedSubtype, setSelectedSubtype] = useState(null);
    const [appliedSubtype, setAppliedSubtype] = useState(null);
    const [showFilters, setShowFilters] = useState(false);

    // Summary card filter
    const [activeStatus, setActiveStatus] = useState("All");

    // Excel Download
    const downloadExcel = (row) => {
        const worksheetData = [
            {
                "Report Type": row.type,
                "Sub Type": row.subType,
                "Date Range": row.dateRange,
                "Requested On": row.requestedOn,
                "Generated On": row.generatedOn,
                Status: row.status,
            },
        ];

        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

        XLSX.writeFile(
            workbook,
            `${row.subType.replace(/\s+/g, "_")}_Report.xlsx`
        );
    };

    // Table Columns
    const columns = [
        {
            name: "Type",
            selector: (row) => row.type,
            sortable: true,
            minWidth: "130px",
        },
        {
            name: "Sub Type",
            selector: (row) => row.subType,
            sortable: true,
            minWidth: "180px",
        },
        {
            name: "Date Range",
            selector: (row) => row.dateRange,
            sortable: true,
            minWidth: "260px",
        },
        {
            name: "Requested On",
            selector: (row) => row.requestedOn,
            minWidth: "190px",
            cell: (row) => (
                <div className="py-2">
                    {row.requestedOn}
                </div>
            ),
        },
        {
            name: "Generated On",
            selector: (row) => row.generatedOn,
            sortable: true,
            minWidth: "150px",
        },
        {
            name: "Status",
            selector: (row) => row.status,
            minWidth: "110px",
            cell: (row) => (
                <Badge
                    color={row.status === "Generated" ? "success" : "warning"}
                >
                    {row.status}
                </Badge>
            ),
        },
        {
            name: "Download Report",
            minWidth: "160px",
            cell: (row) => (
                <Button
                    color="link"
                    className="text-st text-decoration-none p-0 d-flex align-items-center gap-2"
                    onClick={() => downloadExcel(row)}
                    disabled={row.status !== "Generated"}
                >
                    <FiDownload size={17} />
                    Download
                </Button>
            ),
        },
    ];

    // Category, subtype and status filtering
    const filteredData = reportData.filter((row) => {
        const categoryMatch =
            activeCategory === "All" ||
            (
                activeCategory === "Fulfilment" && row.type === "Fulfilment Reports"
            ) ||
            (
                activeCategory === "Invoices" && row.type === "Invoice Reports"
            ) ||
            (
                activeCategory === "Payment" && row.type === "Payment Reports"
            ) ||
            (
                activeCategory === "Tax" && row.type === "Tax Reports"
            );

        const subtypeMatch =
            !appliedSubtype || row.subType === appliedSubtype.value;

        const statusMatch =
            activeStatus === "All" ||
            row.requestStatus === activeStatus;

        return categoryMatch && subtypeMatch && statusMatch;
    });

    // Summary counts
    const requestedCount = reportData.filter(
        (row) => row.requestStatus === "Requested"
    ).length;

    const scheduledCount = reportData.filter(
        (row) => row.requestStatus === "Scheduled"
    ).length;


    const [isOpen, setIsOpen] = useState(false);

    const [lastRequest, setLastRequest] = useState(null);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    // Receive report request
    const handleReportSubmit = (payload) => {
        console.log("Report Request Data:", payload);

        setLastRequest(payload);

        // Connect your API here
    };

    return (
        <>
            <Row className="align-items-center mb-2">
                <Col md="6">
                    <Breadcrumb className='my-2'>
                        <BreadcrumbItem>
                            <h5>Reports</h5>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>
                            Payment
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
                <Col md="6">
                    <div className="ms-auto text-end">
                        <Button color="primary" size="sm" onClick={toggleSidebar}>
                            Request New Report
                        </Button>
                    </div>
                </Col>
            </Row>

            <Row className="g-2 mb-3">
                <Col xs="6" sm="4" md="2">
                    <Card
                        className={activeStatus === "Requested" ? "border-primary" : "bg-light"}
                        onClick={() => setActiveStatus(activeStatus === "Requested" ? "All" : "Requested")}
                        style={{ cursor: "pointer" }}
                    >
                        <CardBody className="py-2 px-3">
                            <h5 className="text-st mb-0">{requestedCount}</h5>
                            <small>Requested</small>
                        </CardBody>
                    </Card>
                </Col>

                <Col xs="6" sm="4" md="2">
                    <Card
                        className={activeStatus === "Scheduled" ? "border-primary" : "bg-light"}
                        onClick={() => setActiveStatus(activeStatus === "Scheduled" ? "All" : "Scheduled")}
                        style={{ cursor: "pointer" }}
                    >
                        <CardBody className="py-2 px-3">
                            <h5 className="mb-0">{scheduledCount}</h5>
                            <small>Scheduled</small>
                        </CardBody>
                    </Card>
                </Col>
            </Row>


            <Row className="align-items-center g-3 mb-3">

                <Col xs="12" lg>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                color="light"
                                outline={activeCategory !== category}
                                className={`rounded-pill px-3 py-1 ${activeCategory === category
                                    ? "bg-primary-subtle text-st border-0"
                                    : "bg-white text-dark border"
                                    }`}
                                onClick={() => {
                                    setActiveCategory(category);
                                    setAppliedSubtype(null);
                                    setSelectedSubtype(null);
                                }}
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </Col>

                <Col xs="12" lg="auto">
                    <div className="d-flex flex-wrap align-items-center gap-2">

                        <Button
                            color="primary"
                            outline
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <FiSliders />
                        </Button>

                        <div style={{ width: "250px", maxWidth: "100%" }}>
                            <Select
                                options={subtypeOptions}
                                value={selectedSubtype}
                                onChange={setSelectedSubtype}
                                isClearable
                                isSearchable
                                placeholder="All Subtypes"
                            />
                        </div>

                        <Button
                            color="primary"
                            outline
                            onClick={() => setAppliedSubtype(selectedSubtype)}
                        >
                            Apply
                        </Button>

                    </div>
                </Col>

            </Row>

            {showFilters && (
                <Card className="mb-3">
                    <CardBody>
                        Select a category and subtype, then click Apply to filter reports.
                    </CardBody>
                </Card>
            )}

            <DataTable
                columns={columns}
                data={filteredData}
                pagination
                paginationPerPage={10}
                paginationRowsPerPageOptions={[5, 10, 20]}
                highlightOnHover
                responsive
                striped
                noDataComponent="No reports found"
            />


            {lastRequest && (
                <div className="alert alert-success">
                    Last requested: {lastRequest.reportName}
                </div>
            )}

            <Offcanvas
                isOpen={isOpen}
                toggle={toggleSidebar}
                direction="end"
                style={{ width: "min(900px, 100vw)" }}
            >
                <RequestNewReportSidebar
                    width="100%"
                    height="100%"
                    onSubmit={handleReportSubmit}
                    onClose={toggleSidebar}
                />
            </Offcanvas>
        </>
    );
};

export default Reports;
