
import React from "react";
import { Button, Input, Label, FormGroup } from "reactstrap";
import Select from "react-select";

const selectStyles = {
  control: (base) => ({
    ...base,
    minHeight: "25px",
    height: "25px",
    fontSize: "9px",
    borderRadius: "2px",
    boxShadow: "none",
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 4px",
  }),
  indicatorsContainer: (base) => ({
    ...base,
    height: "23px",
  }),
  option: (base) => ({
    ...base,
    fontSize: "10px",
    padding: "5px",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 20,
  }),
};

const selectOptions = (values) =>
  values.map((value) => ({ label: value, value }));

const OrderFilters = ({ filters, setFilters, onReset }) => {

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleCheckbox = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value],
    }));
  };

  const checkOption = (label, key, value) => (
    <FormGroup check className="mb-1">
      <Input
        type="checkbox"
        className="mt-0 me-1"
        checked={filters[key].includes(value)}
        onChange={() => toggleCheckbox(key, value)}
      />
      <Label check className="small text-secondary">
        {label}
      </Label>
    </FormGroup>
  );

  return (
    <div className="p-2">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-primary fw-semibold small">FILTER</span>

        <Button
          color="link"
          size="sm"
          className="p-0 text-primary text-decoration-none"
          onClick={onReset}
        >
          <small>RESET</small>
        </Button>
      </div>

      {/* Fulfilment Type */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          FULFILMENT TYPE
        </Label>

        <Select
          options={selectOptions(["Packed", "Ready to Dispatch"])}
          value={filters.fulfilment}
          onChange={(value) => updateFilter("fulfilment", value)}
          placeholder="All"
          isClearable
          styles={selectStyles}
        />
      </div>

      {/* Pre Cancellation */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          PRE CANCELLATION STATUS
        </Label>

        {checkOption("Packed", "preCancellation", "Packed")}
        {checkOption(
          "Ready to Dispatch",
          "preCancellation",
          "Ready to Dispatch"
        )}
      </div>

      {/* Cancellation Type */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          CANCELLATION TYPE
        </Label>

        <Select
          options={selectOptions([
            "Courier Return",
            "Buyer Cancellation",
          ])}
          value={filters.cancellationType}
          onChange={(value) => updateFilter("cancellationType", value)}
          placeholder="All"
          isClearable
          styles={selectStyles}
        />
      </div>

      {/* Seller Cancellation */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          SELLER CANCELLATION
        </Label>

        {checkOption("Self", "sellerCancellation", "Self")}
        {checkOption("RTS Breach", "sellerCancellation", "RTS Breach")}
        {checkOption(
          "Reattempt Breach",
          "sellerCancellation",
          "Reattempt Breach"
        )}
      </div>

      {/* Order Cancellation Date */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          ORDER CANCELLATION
        </Label>

        <Input
          type="date"
          bsSize="sm"
          className="small"
          onChange={(e) => updateFilter("orderCancellation", e.target.value)}
        />
      </div>

      {/* Order Approval */}
      <div className="mb-3">
        <Label className="text-secondary small mb-1">
          ORDER APPROVAL
        </Label>

        <Input
          type="date"
          bsSize="sm"
          className="small"
          onChange={(e) => updateFilter("orderApproval", e.target.value)}
        />
      </div>

      {/* Special Filters */}
      <div className="mb-2">
        <Label className="text-secondary small mb-1">
          SPECIAL FILTERS
        </Label>

        <FormGroup check>
          <Input
            type="checkbox"
            className="mt-0 me-1"
            checked={filters.logisticsReturns}
            onChange={(e) =>
              updateFilter("logisticsReturns", e.target.checked)
            }
          />

          <Label check className="small text-secondary">
            Logistics Returns
          </Label>
        </FormGroup>
      </div>

    </div>
  );
};

export default OrderFilters;
