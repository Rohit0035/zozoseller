
import React, { useState } from "react";
import {
  Row,
  Col,
  Input,
  Button,
  InputGroup,
  InputGroupText,
} from "reactstrap";

import Select from "react-select";
import { FiSearch, FiSliders } from "react-icons/fi";

const RateCardFilters = () => {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("2026-12-10T14:07");

  const [marketplace, setMarketplace] = useState({
    label: "ZOZOKART",
    value: "zozokart",
  });

  const [fulfillment, setFulfillment] = useState({
    label: "Seller Fulfillment",
    value: "seller",
  });

  const [isFilterChanged, setIsFilterChanged] = useState(false);

  const marketplaceOptions = [
    { label: "ZOZOKART", value: "zozokart" },
  ];

  const fulfillmentOptions = [
    { label: "Seller Fulfillment", value: "seller" },
    { label: "Platform Fulfillment", value: "platform" },
  ];

  const selectStyles = {
    control: (base) => ({
      ...base,
      minHeight: "38px",
      borderRadius: "6px",
      borderColor: "#dee2e6",
      boxShadow: "none",
      fontSize: "13px",
      "&:hover": {
        borderColor: "#adb5bd",
      },
    }),
    menu: (base) => ({
      ...base,
      zIndex: 9999,
    }),
  };

  const handleGetRateCard = () => {
    const filters = {
      search,
      date,
      marketplace: marketplace?.value || "",
      fulfillment: fulfillment?.value || "",
    };

    console.log("Rate Card Filters:", filters);

    // Call your rate card API here

    setIsFilterChanged(false);
  };

  return (
    <Row className="align-items-center g-2 mb-2">

      {/* Product Search */}
      <Col xs={12} md={3}>
        <InputGroup>
          <InputGroupText className="bg-white">
            <FiSearch />
          </InputGroupText>

          <Input
            placeholder="Search Product Vertical or FSN"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsFilterChanged(true);
            }}
          />
        </InputGroup>
      </Col>

      {/* Date & Time */}
      <Col xs={12} md={3}>
        <InputGroup>
          <InputGroupText className="bg-white">
            <FiSliders />
          </InputGroupText>

          <Input
            type="datetime-local"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setIsFilterChanged(true);
            }}
          />
        </InputGroup>
      </Col>

      {/* Marketplace */}
      <Col xs={12} md={2}>
        <Select
          options={marketplaceOptions}
          value={marketplace}
          onChange={(value) => {
            setMarketplace(value);
            setIsFilterChanged(true);
          }}
          styles={selectStyles}
          placeholder="Marketplace"
          isClearable
        />
      </Col>

      {/* Fulfillment Type */}
      <Col xs={12} md={2}>
        <Select
          options={fulfillmentOptions}
          value={fulfillment}
          onChange={(value) => {
            setFulfillment(value);
            setIsFilterChanged(true);
          }}
          styles={selectStyles}
          placeholder="Fulfillment Type"
          isClearable
        />
      </Col>

      {/* Get Rate Card */}
      <Col xs={12} md={2}>
        <Button
          color="primary"
          className="w-100"
          disabled={!isFilterChanged}
          onClick={handleGetRateCard}
        >
          Get Rate Card
        </Button>
      </Col>

    </Row>
  );
};

export default RateCardFilters;
