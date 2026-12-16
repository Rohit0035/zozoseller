
import React, { useState } from "react";

import {
  Input,
  InputGroup,
  InputGroupText,
  Button,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Collapse,
} from "reactstrap";

import {
  FiSearch,
  FiChevronDown,
} from "react-icons/fi";

import { DateRangePicker } from "react-date-range";
import DidNotReceiveReturnPacketSidebar from "./DidNotReceiveReturnPacketSidebar";
import ReceivedReturnPacketIssueSidebar from "./ReceivedReturnPacketIssueSidebar";

const ClaimsToolbar = ({
  search,
  setSearch,
  onDateFilter,
  onDownload,
}) => {
  const [showCustomRange, setShowCustomRange] =
    useState(false);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  // Handle preset date selection and download
  const handlePreset = (days) => {
    const endDate = new Date();
    const startDate = new Date();

    startDate.setDate(endDate.getDate() - days);

    const selectedRange = {
      startDate,
      endDate,
    };

    onDateFilter(selectedRange);
    onDownload(selectedRange);

    setShowCustomRange(false);
  };

  // Handle custom date selection and download
  const handleApply = () => {
    const selectedRange = {
      startDate: dateRange[0].startDate,
      endDate: dateRange[0].endDate,
    };

    onDateFilter(selectedRange);
    onDownload(selectedRange);

    setShowCustomRange(false);
  };


  const [returnPacketOpen, setReturnPacketOpen] = useState(false);

      const [receivedIssueOpen, setReceivedIssueOpen] = useState(false);



  return (
    <>
      <div className="d-flex justify-content-end align-items-center flex-wrap gap-2">

        {/* Search */}
        <InputGroup style={{ width: "250px" }}>
          <Input
            placeholder="Search by Tracking ID / Order ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <InputGroupText>
            <FiSearch />
          </InputGroupText>
        </InputGroup>

        {/* Download Report */}
        <UncontrolledDropdown>
          <DropdownToggle
            color="white"
            className="border border-primary text-primary"
          >
            Download Report <FiChevronDown />
          </DropdownToggle>

          <DropdownMenu end>
            <DropdownItem onClick={() => handlePreset(3)}>
              Last 3 days
            </DropdownItem>

            <DropdownItem onClick={() => handlePreset(7)}>
              Last 7 days
            </DropdownItem>

            <DropdownItem onClick={() => handlePreset(15)}>
              Last 15 days
            </DropdownItem>

            <DropdownItem onClick={() => handlePreset(30)}>
              Last 30 days
            </DropdownItem>

            <DropdownItem divider />

            <DropdownItem
              onClick={() => setShowCustomRange((prev) => !prev)}
            >
              Custom Date Range
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>

        {/* Raise New Claim */}
        <UncontrolledDropdown>
          <DropdownToggle color="primary">
            Raise New Claim <FiChevronDown />
          </DropdownToggle>

          <DropdownMenu end>
           
            <DropdownItem
             onClick={() => setReceivedIssueOpen(true)}
            >
              Issue(s) with a received return packet
            </DropdownItem>

            <DropdownItem
              onClick={() => setReturnPacketOpen(true)}
            >
              Did not receive a return packet
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>

      </div>

      {/* Custom Date Range Calendar */}
      <Collapse isOpen={showCustomRange}>
        <div className="mt-3 p-3 border rounded bg-white" style={{ position: 'absolute', zIndex: "999999" }}>

          <DateRangePicker
            ranges={dateRange}
            onChange={(item) =>
              setDateRange([item.selection])
            }
            moveRangeOnFirstSelection={false}
            rangeColors={["#3158df"]}
          />

          <div className="d-flex gap-2 mt-2">

            <Button
              color="primary"
              onClick={handleApply}
            >
              Apply Date Range & Download
            </Button>

            <Button
              color="secondary"
              outline
              onClick={() => setShowCustomRange(false)}
            >
              Cancel
            </Button>

          </div>
        </div>
      </Collapse>

      {/* Return Packet Sidebar */}
      <DidNotReceiveReturnPacketSidebar
        isOpen={returnPacketOpen}
        toggle={() => setReturnPacketOpen(false)}
      />


      {/* recived */}
       <ReceivedReturnPacketIssueSidebar
                isOpen={receivedIssueOpen}
                toggle={() => setReceivedIssueOpen(false)}
            />


    </>


  );
};

export default ClaimsToolbar;
