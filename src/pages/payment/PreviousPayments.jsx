
import React, { useState, useEffect, useMemo } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  Button,
  Input,
  InputGroup,
  Breadcrumb,
  BreadcrumbItem,
  Badge,
  UncontrolledTooltip,
  Alert
} from "reactstrap";

import DataTable from "react-data-table-component";
import {
  FaCalendarAlt,
  FaSearch,
  FaInfoCircle,
  FaFilter
} from "react-icons/fa";

import { DateRange } from "react-date-range";
import { format } from "date-fns";
import classnames from "classnames";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import {
  getAvailableMonths,
  getPreviousPayments
} from "../../api/paymentAPI";

import ReportCenterBadge from
  "../../components/payments/ReportCenterBadge";

// --------------------------------------------------
// DEMO DATA
// --------------------------------------------------

const demoPayments = [
  {
    id: 1,
    date: "2026-12-07",
    bank: "N/A",
    neft: "N/A",
    balanceType: "Postpaid",
    amount: 0,
    negative: true
  },
  {
    id: 2,
    date: "2026-12-07",
    bank: "N/A",
    neft: "N/A",
    balanceType: "Prepaid",
    amount: 0,
    negative: true
  },
  {
    id: 3,
    date: "2026-12-04",
    bank: "N/A",
    neft: "N/A",
    balanceType: "Postpaid",
    amount: 0,
    negative: true
  },
  {
    id: 4,
    date: "2026-12-04",
    bank: "N/A",
    neft: "N/A",
    balanceType: "Prepaid",
    amount: 0,
    negative: true
  },
  {
    id: 5,
    date: "2026-12-02",
    bank: "XXXXXXXXXXXX19IL",
    neft: "NFT-/XUTR/DEUTH026336A0Y1LX",
    balanceType: "Postpaid",
    amount: 17,
    negative: false
  },
  {
    id: 6,
    date: "2026-12-02",
    bank: "XXXXXXXXXXXX19IL",
    neft: "NFT-/XUTR/DEUTH026336A09J0X",
    balanceType: "Prepaid",
    amount: 740,
    negative: false
  }
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const PreviousPayments = () => {

  const [availableMonths, setAvailableMonths] = useState([
    "Dec'26",
    "Nov'26",
    "Oct'26",
    "Sep'26",
    "Aug'26",
    "Jul'26"
  ]);

  const [activeTab, setActiveTab] = useState("Dec'26");

  const [payments, setPayments] = useState(demoPayments);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");

  const [activeFilter, setActiveFilter] = useState("All");

  const [showDateRange, setShowDateRange] = useState(false);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(2026, 11, 1),
      endDate: new Date(2026, 11, 31),
      key: "selection"
    }
  ]);

  // --------------------------------------------------
  // FETCH AVAILABLE MONTHS
  // --------------------------------------------------

  const fetchAvailableMonths = async () => {
    try {
      const response = await getAvailableMonths();

      if (response?.success && response.data?.length) {
        setAvailableMonths(response.data);
        setActiveTab(response.data[0]);
      }
    } catch (err) {
      console.error("Month API error:", err);
    }
  };

  // --------------------------------------------------
  // FETCH PAYMENTS
  // --------------------------------------------------

  const fetchPaymentData = async (
    month,
    selectedDateRange = null
  ) => {

    setLoading(true);
    setError("");

    try {

      const params = {
        month: month || null,
        startDate: selectedDateRange
          ? format(selectedDateRange[0].startDate, "yyyy-MM-dd")
          : null,
        endDate: selectedDateRange
          ? format(selectedDateRange[0].endDate, "yyyy-MM-dd")
          : null
      };

      const response = await getPreviousPayments(params);

      if (response?.success && Array.isArray(response.data)) {
        setPayments(response.data);
      } else {
        setPayments(demoPayments);
      }

    } catch (err) {

      console.error("Payment API error:", err);

      // Demo fallback
      setPayments(demoPayments);

      setError("Showing demo payment data.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailableMonths();
  }, []);

  useEffect(() => {
    if (activeTab) {
      fetchPaymentData(activeTab);
    }
  }, [activeTab]);

  // --------------------------------------------------
  // MONTH TAB
  // --------------------------------------------------

  const toggleTab = (month) => {

    setActiveTab(month);
    setActiveFilter("All");
    setSearchText("");
    setShowDateRange(false);

    const [monthName, year] = month.split("'");

    const monthMap = {
      Jan: 0, Feb: 1, Mar: 2, Apr: 3,
      May: 4, Jun: 5, Jul: 6, Aug: 7,
      Sep: 8, Oct: 9, Nov: 10, Dec: 11
    };

    const monthIndex = monthMap[monthName];

    const startDate = new Date(
      2000 + Number(year),
      monthIndex,
      1
    );

    const endDate = new Date(
      2000 + Number(year),
      monthIndex + 1,
      0
    );

    setDateRange([
      {
        startDate,
        endDate,
        key: "selection"
      }
    ]);
  };

  // --------------------------------------------------
  // CUSTOM DATE FILTER
  // --------------------------------------------------

  const handleApplyFilter = () => {

    setActiveTab("");
    setActiveFilter("All");

    fetchPaymentData(null, dateRange);

    setShowDateRange(false);
  };

  // --------------------------------------------------
  // SUMMARY CALCULATIONS
  // --------------------------------------------------

  const summary = useMemo(() => {

    const prepaid = payments
      .filter(item => item.balanceType === "Prepaid")
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const postpaid = payments
      .filter(item => item.balanceType === "Postpaid")
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    return {
      prepaid,
      postpaid,
      total: prepaid + postpaid
    };

  }, [payments]);

  // --------------------------------------------------
  // TAG + SEARCH FILTER
  // --------------------------------------------------

  const filteredData = useMemo(() => {

    return payments.filter(item => {

      const matchesTag =
        activeFilter === "All" ||
        item.balanceType?.toLowerCase() === activeFilter.toLowerCase();

      const matchesSearch =
        item.neft?.toLowerCase().includes(searchText.toLowerCase()) ||
        item.bank?.toLowerCase().includes(searchText.toLowerCase());

      return matchesTag && matchesSearch;

    });

  }, [payments, activeFilter, searchText]);

  // --------------------------------------------------
  // TABLE COLUMNS
  // --------------------------------------------------

  const columns = [

    {
      name: "Payment Date",
      selector: row => row.date,
      sortable: true,
      minWidth: "190px",
      cell: row => (
        <span>
          {format(new Date(row.date), "MMMM d, yyyy")}
        </span>
      )
    },

    {
      name: "Bank Account",
      selector: row => row.bank,
      minWidth: "210px"
    },

    {
      name: "NEFT ID",
      selector: row => row.neft,
      minWidth: "270px"
    },

    {
      name: "Balance Account Type",
      selector: row => row.balanceType,
      minWidth: "210px",
      cell: row => (

        <Badge
          color={
            row.balanceType === "Prepaid"
              ? "primary"
              : "info"
          }
          pill
          className="px-3 py-2"
        >
          {row.balanceType}
        </Badge>

      )
    },

    {
      name: "Payment Amount",
      selector: row => row.amount,
      sortable: true,
      minWidth: "220px",

      cell: row => {

        const tooltipId = `payment-info-${row.id}`;

        return (
          <div className="d-flex align-items-center gap-2">

            <span className="fw-semibold">
              ₹{Number(row.amount || 0).toLocaleString("en-IN")}
            </span>

            {row.negative && (
              <>
                <FaInfoCircle
                  id={tooltipId}
                  className="text-secondary"
                  style={{
                    cursor: "pointer",
                    fontSize: "13px"
                  }}
                />

                <UncontrolledTooltip
                  placement="top"
                  target={tooltipId}
                >
                  Net Balance Negative
                </UncontrolledTooltip>
              </>
            )}

          </div>
        );
      }
    }

  ];

  // --------------------------------------------------
  // CUSTOM TABLE STYLES
  // --------------------------------------------------

  const customStyles = {

    headRow: {
      style: {
        backgroundColor: "#f5f5f5",
        minHeight: "42px"
      }
    },

    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "600",
        color: "#334155"
      }
    },

    rows: {
      style: {
        minHeight: "50px",
        fontSize: "12px",
        color: "#344054",
        borderBottom: "1px solid #eeeeee"
      }
    },

    cells: {
      style: {
        padding: "10px 8px"
      }
    }

  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (

    <Container fluid className="previous-payments-page">

      {/* HEADER */}

      <Row className="align-items-center mb-3">

        <Col md={6}>
          <Breadcrumb className="mb-0">
            <BreadcrumbItem>
              <h5 className="mb-0">
                Previous Payments
              </h5>
            </BreadcrumbItem>
          </Breadcrumb>
        </Col>

        <Col md={6}>
          <InputGroup className="ms-auto" style={{ maxWidth: "280px" }}>
            <Input
              placeholder="Search by NEFT ID"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />

            <Button color="light">
              <FaSearch />
            </Button>
          </InputGroup>
        </Col>

      </Row>

      {/* REPORT CENTER BANNER */}

      <Row className="mb-3">
        <Col>
          <ReportCenterBadge />
        </Col>
      </Row>

     

      {/* FILTER SECTION */}

      <Row className="align-items-center mb-3">

        <Col md={5}>

          <Button
            color="light"
            className="border"
            onClick={() => setShowDateRange(!showDateRange)}
          >

            <FaCalendarAlt className="me-2" />

            {`${format(dateRange[0].startDate, "dd MMM yyyy")} - ${format(
              dateRange[0].endDate,
              "dd MMM yyyy"
            )}`}

          </Button>

          {showDateRange && (

            <div
              className="bg-white shadow rounded p-2"
              style={{
                position: "absolute",
                zIndex: 1000
              }}
            >

              <DateRange
                editableDateInputs
                onChange={item => setDateRange([item.selection])}
                moveRangeOnFirstSelection={false}
                ranges={dateRange}
                months={2}
                direction="horizontal"
              />

              <div className="text-end">

                <Button
                  size="sm"
                  color="primary"
                  onClick={handleApplyFilter}
                >
                  Apply Filter
                </Button>

              </div>

            </div>

          )}

        </Col>

        {/* TAG FILTERS */}

        <Col md={7} className="text-md-end mt-2 mt-md-0">

          <span className="text-muted small me-2">
            <FaFilter className="me-1" />
            Filter:
          </span>

          {["All", "Prepaid", "Postpaid"].map(tag => (

            <Button
              key={tag}
              size="sm"
              color={
                activeFilter === tag
                  ? "primary"
                  : "dark"
              }
              outline={activeFilter !== tag}
              className="me-2 mb-1 rounded-pill px-3"
              onClick={() => setActiveFilter(tag)}
            >
              {tag}
            </Button>

          ))}

        </Col>

      </Row>

      {/* MONTH TABS + TABLE */}

      <Card className="border-0 shadow-sm">

        <CardBody className="p-0">

          <Nav tabs className="mb-3">

            {availableMonths.map(month => (

              <NavItem key={month}>

                <NavLink
                  className={classnames({
                    active: activeTab === month
                  })}
                  onClick={() => toggleTab(month)}
                  style={{
                    cursor: "pointer",
                    fontSize: "13px"
                  }}
                >
                  {month}
                </NavLink>

              </NavItem>

            ))}

            <NavItem>

              <NavLink
                className={classnames({
                  active: activeTab === ""
                })}
                onClick={() => {
                  setActiveTab("");
                  setShowDateRange(true);
                }}
                style={{
                  cursor: "pointer",
                  fontSize: "13px"
                }}
              >
                Other Dates
              </NavLink>

            </NavItem>

          </Nav>

          {/* ERROR / DEMO MESSAGE */}

          {error && (
            <Alert color="warning" className="py-2 small">
              {error}
            </Alert>
          )}

          {/* DATA TABLE */}

          <DataTable
            columns={columns}
            data={filteredData}
            customStyles={customStyles}
            progressPending={loading}
            pagination
            paginationPerPage={10}
            paginationRowsPerPageOptions={[10, 25, 50]}
            highlightOnHover
            persistTableHead
            responsive
            noDataComponent={
              <div className="py-4 text-muted">
                No records found.
              </div>
            }
          />

        </CardBody>

      </Card>

    </Container>

  );

};

export default PreviousPayments;
