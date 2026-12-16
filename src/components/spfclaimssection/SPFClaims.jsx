
import React, { useMemo, useState, useCallback } from "react";

import {
  Container,
  Row,
  Col,
  Breadcrumb,
  BreadcrumbItem,
} from "reactstrap";

import ClaimsTabs from "./ClaimsTabs";
import ClaimsStatusCards from "./ClaimsStatusCards";
import ClaimsToolbar from "./ClaimsToolbar";
import ClaimsTable from "./ClaimsTable";

import {
  nfebClaims,
  fbfClaims,
} from "../../data/claimsData";


const SPFClaims = () => {

  // Active tab
  const [activeTab, setActiveTab] = useState("nfeb");

  // Search
  const [search, setSearch] = useState("");

  // Status filter
  const [selectedStatus, setSelectedStatus] = useState(
    "Awaiting your Response"
  );

  // Date filter
  const [dateFilter, setDateFilter] = useState(null);


  // Current tab data
  const currentData = useMemo(() => {
    return activeTab === "nfeb"
      ? nfebClaims
      : fbfClaims;
  }, [activeTab]);


  // Tab switching
  const handleTabChange = useCallback((tab) => {

    if (tab === activeTab) return;

    setActiveTab(tab);
    setSearch("");
    setDateFilter(null);

    setSelectedStatus(
      tab === "nfeb"
        ? "Awaiting your Response"
        : "FBF Orders"
    );

  }, [activeTab]);


  // Date formatting without mutating state
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };


  // Search, status and date filters
  const filteredData = useMemo(() => {

    return currentData.filter((item) => {

      const searchText = search.trim().toLowerCase();

      const searchableValues = [
        item.claimId,
        item.trackingId,
        item.orderId,
        item.itemId,
        item.orderItemId,
        item.productName,
      ];

      const matchesSearch =
        !searchText ||
        searchableValues.some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(searchText)
        );


      const matchesStatus =
        selectedStatus === "All" ||
        item.status === selectedStatus;


      let matchesDate = true;

      if (dateFilter && item.createdOn) {

        const startDate = formatDate(
          dateFilter.startDate
        );

        const endDate = formatDate(
          dateFilter.endDate
        );

        matchesDate =
          item.createdOn >= startDate &&
          item.createdOn <= endDate;
      }


      return (
        matchesSearch &&
        matchesStatus &&
        matchesDate
      );

    });

  }, [
    currentData,
    search,
    selectedStatus,
    dateFilter,
  ]);


  // CSV Download
  const handleDownload = () => {

    const headers =
      activeTab === "nfeb"
        ? [
          "Claim ID",
          "Tracking ID",
          "Order ID",
          "Item ID",
          "Quantity",
          "Product Details",
          "Status",
          "Created On",
        ]
        : [
          "Product Details",
          "Claim ID",
          "Order ID",
          "Order Item ID",
          "Settlement Price",
          "Approved Amount",
          "Created On",
        ];


    const rows = filteredData.map((item) => {

      if (activeTab === "nfeb") {
        return [
          item.claimId,
          item.trackingId,
          item.orderId,
          item.itemId,
          item.quantity,
          item.productName,
          item.status,
          item.createdOn,
        ];
      }

      return [
        item.productName,
        item.claimId,
        item.orderId,
        item.orderItemId,
        item.settlementPrice,
        item.approvedAmount,
        item.createdOn,
      ];

    });


    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");


    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `SPF-Claims-${activeTab}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

  };


  return (
    <>

      {/* Header */}
      <Row className="align-items-center mb-2 ">

        <Col md={5}>
          <Breadcrumb className='my-2'>
            <BreadcrumbItem>
              <h5>SPF Claims</h5>
            </BreadcrumbItem>
            <BreadcrumbItem active>
              Payments Overview
            </BreadcrumbItem>
          </Breadcrumb>
        </Col>

        <Col md={7}>
          <ClaimsToolbar
            search={search}
            setSearch={setSearch}
            onDateFilter={setDateFilter}
            onDownload={handleDownload}
          />
        </Col>

      </Row>


      {/* Tabs */}
      <ClaimsTabs
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        nfebCount={nfebClaims.length}
        fbfCount={fbfClaims.length}
      />


      {/* Status Cards */}
      <ClaimsStatusCards
        activeTab={activeTab}
        data={currentData}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />


      {/* Table */}
      <div className="mt-3">

        <ClaimsTable
          activeTab={activeTab}
          data={filteredData}
        />

      </div>

    </>
  );

};

export default SPFClaims;
