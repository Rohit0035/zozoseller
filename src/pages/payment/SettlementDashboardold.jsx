
import React, { useEffect, useState } from "react";

import {
  Input,
  Button,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  Breadcrumb,
  BreadcrumbItem,
} from "reactstrap";

import {
  FaDownload,
  FaCalendarAlt,
  FaInfoCircle,
} from "react-icons/fa";

import { DateRangePicker } from "react-date-range";
import { format, subDays } from "date-fns";

import DataTable from "react-data-table-component";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import { Link } from "react-router-dom";
import { getSearchOrderSettlements } from "../../api/paymentAPI";

const mockData = {};

const SettlementDashboard = () => {

  // DATE RANGE
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);

  const [dateRange, setDateRange] = useState([
    {
      startDate: subDays(new Date(), 30),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  // SEARCH
  const [searchText, setSearchText] = useState("");

  // OTHER STATES
  const [activeTab, setActiveTab] = useState("Orders ₹0");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  // DATE VALUES
  const selectedStartDate = dateRange[0].startDate;
  const selectedEndDate = dateRange[0].endDate;

  // DATE DROPDOWN
  const toggleDateDropdown = () => {
    setDateDropdownOpen((prev) => !prev);
  };

  // DATE RANGE CHANGE
  const handleDateRangeChange = (ranges) => {
    setDateRange([ranges.selection]);
  };

  // DATE FORMAT
  const formattedDateRange = `${format(
    selectedStartDate,
    "dd MMM yyyy"
  )} - ${format(selectedEndDate, "dd MMM yyyy")}`;

  // TABLE COLUMNS
  const columns = [
    {
      name: "Order ID",
      selector: (row) => row.subOrderUniqueId,
      sortable: true,
    },
    {
      name: "Product",
      selector: (row) => row.orderItems?.[0]?.productId?.name || "-",
      sortable: true,
    },
    {
      name: "Amount (₹)",
      selector: (row) => row.total,
      sortable: true,
    },
    {
      name: "Paid/Unpaid (₹)",
      selector: (row) => row.paymentToVendorStatus,
      sortable: true,
    },
    {
      name: "Paid Amount (₹)",
      selector: (row) => row.paidToVendorAmount,
      sortable: true,
    },
  ];

  // FETCH SETTLEMENT DATA
  const fetchSearchOrderSettlemets = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getSearchOrderSettlements();

      if (response.success) {
        console.log("Backend Response Data:", response.data);

        setData(response.data || []);
        setFilteredData(response.data || []);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError("Failed to fetch payment overview. Please try again.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSearchOrderSettlemets();
  }, []);

  // SEARCH FILTER
  useEffect(() => {
    const filtered = data.filter((item) => {
      const search = searchText.toLowerCase();

      const orderId = item.subOrderUniqueId || "";

      const productName =
        item.orderItems?.[0]?.productId?.name || "";

      return (
        orderId.toLowerCase().includes(search) ||
        productName.toLowerCase().includes(search)
      );
    });

    setFilteredData(filtered);
  }, [searchText, data]);

  // DOWNLOAD
  const handleDownload = () => {
    console.log("Download requested", {
      startDate: format(selectedStartDate, "yyyy-MM-dd"),
      endDate: format(selectedEndDate, "yyyy-MM-dd"),
    });
  };

  return (
    <>
      {/* HEADER */}
      <Row className="align-items-center mb-3">
        <Col md="6">
          <Breadcrumb className="my-2">
            <BreadcrumbItem>
              <h5>Search Order Settlements</h5>
            </BreadcrumbItem>

            <BreadcrumbItem active>
              Payment
            </BreadcrumbItem>
          </Breadcrumb>
        </Col>

        <Col md="6">
          <div className="d-flex justify-content-end">
            <Link
              to="/payments-overview"
              className="btn btn-primary btn-sm"
            >
              Back
            </Link>
          </div>
        </Col>
      </Row>

      {/* FILTERS */}
      <Row className="align-items-center mb-3 g-2">

        {/* DATE RANGE */}
        <Col xs="12" md="4" lg="3">
          <Dropdown
            isOpen={dateDropdownOpen}
            toggle={toggleDateDropdown}
            className="w-100"
          >
            <DropdownToggle
              caret
              color="light"
              className="w-100 text-start border d-flex align-items-center justify-content-between"
            >
              <span className="d-flex align-items-center gap-2">
                <FaCalendarAlt />

                <small>
                  {formattedDateRange}
                </small>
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
            >
              <DateRangePicker
                ranges={dateRange}
                onChange={handleDateRangeChange}
                moveRangeOnFirstSelection={false}
                rangeColors={["#0d6efd"]}
                months={1}
                direction="horizontal"
                showDateDisplay={false}
                showMonthAndYearPickers={true}
                editableDateInputs={true}
                maxDate={new Date()}
              />

              <div className="d-flex justify-content-end gap-2 border-top pt-2">
                <Button
                  size="sm"
                  color="light"
                  onClick={toggleDateDropdown}
                >
                  Close
                </Button>

                <Button
                  size="sm"
                  color="primary"
                  onClick={toggleDateDropdown}
                >
                  Apply
                </Button>
              </div>
            </DropdownMenu>
          </Dropdown>
        </Col>

        {/* SEARCH */}
        <Col xs="12" md="5" lg="6">
          <Input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by Order / Item / Recall..."
            style={{width:"250px"}}
          />
        </Col>

        {/* DOWNLOAD */}
        <Col xs="12" md="3" lg="3" className="text-md-end">
          <Button
            color="primary"
            onClick={handleDownload}
          >
            <FaDownload className="me-2" />
            Request Download
            <FaInfoCircle className="ms-2" />
          </Button>
        </Col>

      </Row>

      {/* TABS */}
      <Nav tabs className="mb-3 flex-wrap">
        <NavItem>
          <NavLink
            href="#"
            active={true}
            onClick={(e) => e.preventDefault()}
            className="text-nowrap"
          >
            Order ₹{totalAmount}
          </NavLink>
        </NavItem>
      </Nav>

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        noHeader
        highlightOnHover
        progressPending={loading}
        persistTableHead
        noDataComponent={
          error || "No settlement records found."
        }
      />
    </>
  );
};

export default SettlementDashboard;