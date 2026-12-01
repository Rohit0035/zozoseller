
import React, { useState } from "react";
import {
  Button,
  ButtonGroup,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
} from "reactstrap";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const presets = [
  { label: "last 7 days", days: 7 },
  { label: "last 30 days", days: 30 },
  { label: "last 60 days", days: 60 },
  { label: "last 90 days", days: 90 },
  { label: "last 180 days", days: 180 },
];

const getRange = (days) => {
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const start = new Date(end);
  start.setDate(start.getDate() - (days - 1));
  start.setHours(0, 0, 0, 0);

  return [start, end];
};

const formatDate = (date) =>
  date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const DateRangeFilter = ({ onApply }) => {
  const [activePreset, setActivePreset] = useState(90);

  const [appliedRange, setAppliedRange] = useState(
    () => getRange(90)
  );

  const [dateRange, setDateRange] = useState(
    () => getRange(90)
  );

  const [startDate, endDate] = dateRange;

  const handlePreset = (days) => {
    const range = getRange(days);

    setDateRange(range);
    setActivePreset(days);
  };

  const handleDateChange = (dates) => {
    setDateRange(dates);
    setActivePreset(null);
  };

  const handleCancel = () => {
    setDateRange(appliedRange);
    setActivePreset(
      presets.find(
        (p) =>
          p.days ===
          Math.round(
            (appliedRange[1] - appliedRange[0]) /
              (1000 * 60 * 60 * 24)
          ) + 1
      )?.days || null
    );
  };

  const handleDone = () => {
    if (!startDate || !endDate) return;

    setAppliedRange(dateRange);

    if (onApply) {
      onApply({
        startDate,
        endDate,
      });
    }
  };

  return (
    <div className="date-range-wrapper">

      <UncontrolledDropdown className="small">

        {/* Dropdown Toggle */}
        <DropdownToggle
          caret
          color=""
          className="date-range-toggle bg-light text-dark border small"
          onClick={() => {
            setDateRange(appliedRange);
          }}
        >
          Returns approved in&nbsp;

          {activePreset
            ? `last ${activePreset} days`
            : startDate && endDate
            ? `${formatDate(startDate)} - ${formatDate(endDate)}`
            : "Select dates"}
        </DropdownToggle>

        {/* Dropdown Content */}
        <DropdownMenu
          className="date-range-menu"
          style={{ minWidth: "570px" }}
        >

          {/* Presets */}
          <ButtonGroup className="w-100 mb-3">

            {presets.map((preset) => (
              <Button
                key={preset.days}
                color={
                  activePreset === preset.days
                    ? "primary"
                    : "dark"
                }
                outline={activePreset !== preset.days}
                onClick={() => handlePreset(preset.days)}
                style={{ fontSize: "13px" }}
              >
                {preset.label}
              </Button>
            ))}

          </ButtonGroup>

          {/* Date Picker */}
          <div className="date-range-calendar">

            <DatePicker
              selected={startDate}
              onChange={handleDateChange}
              startDate={startDate}
              endDate={endDate}
              selectsRange
              monthsShown={2}
              inline
              dateFormat="dd/MM/yyyy"
            />

          </div>

          {/* Footer */}
          <div className="date-range-footer">

            <Button
              color="link"
              onClick={handleCancel}
              data-bs-toggle="dropdown"
            >
              Cancel
            </Button>

            <Button
              color="primary"
              onClick={handleDone}
              disabled={!startDate || !endDate}
              data-bs-toggle="dropdown"
            >
              Done
            </Button>

          </div>

        </DropdownMenu>

      </UncontrolledDropdown>

    </div>
  );
};

export default DateRangeFilter;
